import { useEffect, useRef, useState, useCallback } from 'react';
import PartySocket from 'partysocket';
import { getPartyHost, generateParticipantId } from '../utils/partyHost';

function getStorageKey(roomCode) {
  return `mabavibe_student_${String(roomCode || '').toUpperCase()}`;
}

export function loadStudentSession(roomCode) {
  try {
    const raw = window.localStorage.getItem(getStorageKey(roomCode));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveStudentSession(roomCode, data) {
  try {
    window.localStorage.setItem(getStorageKey(roomCode), JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export function clearStudentSession(roomCode) {
  try {
    window.localStorage.removeItem(getStorageKey(roomCode));
  } catch {
    // ignore
  }
}

export function useStudentRoom(roomCode) {
  const normalizedRoom = String(roomCode || '').trim().toUpperCase();
  const [connectionState, setConnectionState] = useState('connecting');
  const [roomInfo, setRoomInfo] = useState({
    roomCode: normalizedRoom,
    className: `Kelas ${normalizedRoom}`,
    status: 'LOBBY',
    isLocked: false,
  });
  const [joined, setJoined] = useState(false);
  const [roomError, setRoomError] = useState('');
  const [kicked, setKicked] = useState(false);

  const socketRef = useRef(null);
  const latestPayloadRef = useRef(null);

  const sendJson = useCallback((obj) => {
    const ws = socketRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(obj));
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    if (!normalizedRoom) return undefined;

    const ws = new PartySocket({
      host: getPartyHost(),
      room: normalizedRoom.toLowerCase(),
    });
    socketRef.current = ws;

    ws.addEventListener('open', () => {
      setConnectionState('connected');
      // Auto-resync jika sudah pernah join (auto-reconnect saat sinyal balik)
      if (latestPayloadRef.current) {
        ws.send(
          JSON.stringify({
            type: 'JOIN_ROOM',
            ...latestPayloadRef.current,
          })
        );
      }
    });

    ws.addEventListener('close', () => {
      setConnectionState('reconnecting');
    });

    ws.addEventListener('message', (event) => {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }

      if (msg.type === 'HELLO') {
        setRoomInfo({
          roomCode: msg.roomCode || normalizedRoom,
          className: msg.className || `Kelas ${normalizedRoom}`,
          status: msg.status || 'LOBBY',
          isLocked: Boolean(msg.isLocked),
        });
      } else if (msg.type === 'STUDENT_SYNC') {
        setRoomInfo({
          roomCode: msg.roomCode || normalizedRoom,
          className: msg.className || `Kelas ${normalizedRoom}`,
          status: msg.status || 'LOBBY',
          isLocked: Boolean(msg.isLocked),
        });
        setJoined(true);
        setRoomError('');
      } else if (msg.type === 'GAME_STARTED') {
        setRoomInfo((prev) => ({ ...prev, status: 'PLAYING' }));
      } else if (msg.type === 'LOCK_CHANGED') {
        setRoomInfo((prev) => ({ ...prev, isLocked: Boolean(msg.isLocked) }));
      } else if (msg.type === 'ROOM_ENDED') {
        setRoomInfo((prev) => ({ ...prev, status: 'ENDED', isLocked: true }));
      } else if (msg.type === 'ROOM_ERROR') {
        setRoomError(msg.message || 'Tidak bisa bergabung ke room ini.');
      } else if (msg.type === 'KICKED') {
        setKicked(true);
        setJoined(false);
        clearStudentSession(normalizedRoom);
      }
    });

    return () => {
      ws.close();
      socketRef.current = null;
    };
  }, [normalizedRoom]);

  const joinRoom = useCallback(
    ({ participantId, name, gender, step = 0, stageLabel = 'Menunggu di Lobby', finished = false, result = null }) => {
      const pid = participantId || generateParticipantId();
      const payload = {
        participantId: pid,
        name,
        gender,
        step,
        stageLabel,
        finished,
        result,
      };
      latestPayloadRef.current = payload;
      setRoomError('');
      sendJson({ type: 'JOIN_ROOM', ...payload });
      return pid;
    },
    [sendJson]
  );

  const sendProgress = useCallback(
    ({ participantId, step, stageLabel }) => {
      if (latestPayloadRef.current) {
        latestPayloadRef.current = {
          ...latestPayloadRef.current,
          step,
          stageLabel,
        };
      }
      sendJson({
        type: 'PROGRESS_UPDATE',
        participantId,
        step,
        stageLabel,
      });
    },
    [sendJson]
  );

  const sendResult = useCallback(
    ({ participantId, result }) => {
      if (latestPayloadRef.current) {
        latestPayloadRef.current = {
          ...latestPayloadRef.current,
          step: 17,
          stageLabel: 'Selesai',
          finished: true,
          result,
        };
      }
      sendJson({
        type: 'SUBMIT_RESULT',
        participantId,
        result,
      });
    },
    [sendJson]
  );

  return {
    connectionState,
    roomInfo,
    joined,
    roomError,
    kicked,
    joinRoom,
    sendProgress,
    sendResult,
  };
}
