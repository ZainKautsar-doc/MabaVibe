import type * as Party from 'partykit/server';

interface ParticipantResult {
  winnerId: string;
  facultyName: string;
  title: string;
  pensiRole: string;
  matchPercent: number;
  top3: Array<{ id: string; matchPercent: number }>;
}

interface Participant {
  id: string;
  name: string;
  gender: 'l' | 'p';
  connected: boolean;
  step: number;
  totalSteps: number;
  stageLabel: string;
  finished: boolean;
  joinedAt: number;
  finishedAt: number | null;
  lastSeen: number;
  result: ParticipantResult | null;
}

interface RoomState {
  roomCode: string;
  className: string;
  status: 'LOBBY' | 'PLAYING' | 'ENDED';
  isLocked: boolean;
  createdAt: number;
  startedAt: number | null;
  endedAt: number | null;
  participants: Record<string, Participant>;
}

type ConnState =
  | { role: 'admin' }
  | { role: 'student'; participantId: string }
  | null;

export default class MabaVibeRoom implements Party.Server {
  state: RoomState;
  kickedIds: Set<string>;
  broadcastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(readonly room: Party.Room) {
    this.kickedIds = new Set();
    this.state = {
      roomCode: room.id.toUpperCase(),
      className: `Kelas ${room.id.toUpperCase()}`,
      status: 'LOBBY',
      isLocked: false,
      createdAt: Date.now(),
      startedAt: null,
      endedAt: null,
      participants: {},
    };
  }

  getExpectedPin(): string {
    const envPin = (this.room.env?.ADMIN_PIN as string | undefined) || '552026';
    return String(envPin).trim();
  }

  scheduleAdminBroadcast(immediate = false) {
    if (immediate) {
      if (this.broadcastTimer) {
        clearTimeout(this.broadcastTimer);
        this.broadcastTimer = null;
      }
      this.broadcastToAdmins({ type: 'ROOM_STATE', state: this.state });
      return;
    }

    if (this.broadcastTimer) return;
    this.broadcastTimer = setTimeout(() => {
      this.broadcastTimer = null;
      this.broadcastToAdmins({ type: 'ROOM_STATE', state: this.state });
    }, 220);
  }

  broadcastToAdmins(payload: unknown) {
    const raw = JSON.stringify(payload);
    for (const conn of this.room.getConnections<ConnState>()) {
      if (conn.state?.role === 'admin') {
        conn.send(raw);
      }
    }
  }

  broadcastToStudents(payload: unknown) {
    const raw = JSON.stringify(payload);
    for (const conn of this.room.getConnections<ConnState>()) {
      if (conn.state?.role === 'student') {
        conn.send(raw);
      }
    }
  }

  onConnect(conn: Party.Connection<ConnState>) {
    conn.send(
      JSON.stringify({
        type: 'HELLO',
        roomCode: this.state.roomCode,
        className: this.state.className,
        status: this.state.status,
        isLocked: this.state.isLocked,
      })
    );
  }

  onMessage(message: string, sender: Party.Connection<ConnState>) {
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(message);
    } catch {
      return;
    }

    const type = String(data.type || '');

    // --- ADMIN AUTH ---
    if (type === 'ADMIN_AUTH') {
      const pin = String(data.pin || '').trim();
      if (pin !== this.getExpectedPin()) {
        sender.send(
          JSON.stringify({
            type: 'ADMIN_AUTH_ERROR',
            message: 'PIN Panitia KKN tidak sesuai.',
          })
        );
        return;
      }

      if (typeof data.className === 'string' && data.className.trim()) {
        this.state.className = data.className.trim().slice(0, 60);
      }

      sender.setState({ role: 'admin' });
      sender.send(
        JSON.stringify({
          type: 'ADMIN_AUTH_OK',
          state: this.state,
        })
      );
      return;
    }

    // --- ADMIN CONTROLS ---
    if (
      type === 'START_GAME' ||
      type === 'TOGGLE_LOCK' ||
      type === 'KICK_PARTICIPANT' ||
      type === 'END_ROOM' ||
      type === 'UPDATE_CLASS_NAME'
    ) {
      if (sender.state?.role !== 'admin') {
        sender.send(
          JSON.stringify({
            type: 'ERROR',
            message: 'Akses ditolak. Hanya Admin yang bisa melakukan aksi ini.',
          })
        );
        return;
      }

      if (type === 'START_GAME') {
        if (this.state.status === 'LOBBY') {
          this.state.status = 'PLAYING';
          this.state.startedAt = Date.now();
          this.broadcastToStudents({
            type: 'GAME_STARTED',
            startedAt: this.state.startedAt,
          });
          this.scheduleAdminBroadcast(true);
        }
        return;
      }

      if (type === 'TOGGLE_LOCK') {
        this.state.isLocked = Boolean(data.isLocked);
        this.broadcastToStudents({
          type: 'LOCK_CHANGED',
          isLocked: this.state.isLocked,
        });
        this.scheduleAdminBroadcast(true);
        return;
      }

      if (type === 'UPDATE_CLASS_NAME') {
        if (typeof data.className === 'string' && data.className.trim()) {
          this.state.className = data.className.trim().slice(0, 60);
          this.scheduleAdminBroadcast(true);
        }
        return;
      }

      if (type === 'KICK_PARTICIPANT') {
        const pid = String(data.participantId || '');
        if (!pid) return;
        this.kickedIds.add(pid);
        delete this.state.participants[pid];

        for (const conn of this.room.getConnections<ConnState>()) {
          if (conn.state?.role === 'student' && conn.state.participantId === pid) {
            conn.send(
              JSON.stringify({
                type: 'KICKED',
                message: 'Kamu dikeluarkan dari room oleh Admin.',
              })
            );
            conn.close(4001, 'Kicked by admin');
          }
        }
        this.scheduleAdminBroadcast(true);
        return;
      }

      if (type === 'END_ROOM') {
        this.state.status = 'ENDED';
        this.state.endedAt = Date.now();
        this.state.isLocked = true;
        this.broadcastToStudents({
          type: 'ROOM_ENDED',
          endedAt: this.state.endedAt,
        });
        this.scheduleAdminBroadcast(true);
        return;
      }
    }

    // --- STUDENT EVENTS ---
    if (type === 'JOIN_ROOM') {
      const pid = String(data.participantId || '').trim();
      const name = String(data.name || '').trim().slice(0, 28);
      const gender: 'l' | 'p' = data.gender === 'p' ? 'p' : 'l';

      if (!pid || !name) {
        sender.send(
          JSON.stringify({
            type: 'ROOM_ERROR',
            message: 'Data peserta tidak lengkap.',
          })
        );
        return;
      }

      if (this.kickedIds.has(pid)) {
        sender.send(
          JSON.stringify({
            type: 'KICKED',
            message: 'Kamu telah dikeluarkan dari room oleh Admin.',
          })
        );
        return;
      }

      const existing = this.state.participants[pid];
      if (!existing && this.state.status === 'ENDED') {
        sender.send(
          JSON.stringify({
            type: 'ROOM_ERROR',
            message: 'Sesi kelas ini sudah berakhir.',
          })
        );
        return;
      }

      if (!existing && this.state.isLocked) {
        sender.send(
          JSON.stringify({
            type: 'ROOM_ERROR',
            message: 'Room sedang dikunci oleh Admin. Hubungi panitia KKN di depan kelas.',
          })
        );
        return;
      }

      const now = Date.now();
      const incomingStep = typeof data.step === 'number' ? Math.max(0, Math.min(17, data.step)) : 0;
      const incomingFinished = Boolean(data.finished);
      const incomingResult = (data.result as ParticipantResult | null) || null;
      const incomingLabel =
        typeof data.stageLabel === 'string' && data.stageLabel
          ? data.stageLabel
          : this.state.status === 'LOBBY'
            ? 'Menunggu di Lobby'
            : 'Babak 1 • Soal 1/14';

      const merged: Participant = existing
        ? {
            ...existing,
            name,
            gender,
            connected: true,
            lastSeen: now,
            step: Math.max(existing.step, incomingStep),
            stageLabel: incomingFinished
              ? 'Selesai'
              : incomingStep >= existing.step
                ? incomingLabel
                : existing.stageLabel,
            finished: existing.finished || incomingFinished,
            finishedAt: existing.finishedAt || (incomingFinished ? now : null),
            result: existing.result || incomingResult,
          }
        : {
            id: pid,
            name,
            gender,
            connected: true,
            step: incomingStep,
            totalSteps: 17,
            stageLabel: incomingFinished ? 'Selesai' : incomingLabel,
            finished: incomingFinished,
            joinedAt: now,
            finishedAt: incomingFinished ? now : null,
            lastSeen: now,
            result: incomingResult,
          };

      this.state.participants[pid] = merged;
      sender.setState({ role: 'student', participantId: pid });

      sender.send(
        JSON.stringify({
          type: 'STUDENT_SYNC',
          roomCode: this.state.roomCode,
          className: this.state.className,
          status: this.state.status,
          isLocked: this.state.isLocked,
          participant: merged,
        })
      );

      this.scheduleAdminBroadcast();
      return;
    }

    if (type === 'PROGRESS_UPDATE') {
      const pid = sender.state?.role === 'student' ? sender.state.participantId : String(data.participantId || '');
      const existing = this.state.participants[pid];
      if (!existing || this.state.status === 'ENDED') return;

      const step = typeof data.step === 'number' ? Math.max(0, Math.min(17, data.step)) : existing.step;
      const stageLabel = typeof data.stageLabel === 'string' ? data.stageLabel : existing.stageLabel;

      existing.step = Math.max(existing.step, step);
      existing.stageLabel = existing.finished ? 'Selesai' : stageLabel;
      existing.connected = true;
      existing.lastSeen = Date.now();

      this.scheduleAdminBroadcast();
      return;
    }

    if (type === 'SUBMIT_RESULT') {
      const pid = sender.state?.role === 'student' ? sender.state.participantId : String(data.participantId || '');
      const existing = this.state.participants[pid];
      if (!existing) return;

      const result = data.result as ParticipantResult | undefined;
      if (!result || !result.winnerId) return;

      existing.finished = true;
      existing.step = 17;
      existing.stageLabel = 'Selesai';
      existing.finishedAt = existing.finishedAt || Date.now();
      existing.lastSeen = Date.now();
      existing.connected = true;
      existing.result = result;

      this.scheduleAdminBroadcast(true);
    }
  }

  onClose(conn: Party.Connection<ConnState>) {
    if (conn.state?.role !== 'student') return;
    const pid = conn.state.participantId;
    const participant = this.state.participants[pid];
    if (!participant) return;

    // Check if another active tab/socket belongs to the same participantId
    let stillConnected = false;
    for (const other of this.room.getConnections<ConnState>()) {
      if (other.id !== conn.id && other.state?.role === 'student' && other.state.participantId === pid) {
        stillConnected = true;
        break;
      }
    }

    if (!stillConnected) {
      participant.connected = false;
      participant.lastSeen = Date.now();
      this.scheduleAdminBroadcast();
    }
  }
}

MabaVibeRoom satisfies Party.Worker;
