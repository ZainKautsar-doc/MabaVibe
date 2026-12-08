import { useEffect, useRef, useState, useCallback } from 'react';
import PartySocket from 'partysocket';
import { getPartyHost } from '../utils/partyHost';

export function useAdminRoom({ roomCode, pin, initialClassName = '' }) {
  const normalizedRoom = String(roomCode || '').trim().toUpperCase();
  const [connectionState, setConnectionState] = useState('connecting');
  const [authStatus, setAuthStatus] = useState('authenticating'); // 'authenticating' | 'authenticated' | 'error'
  const [authError, setAuthError] = useState('');
  const [roomState, setRoomState] = useState(null);

  const socketRef = useRef(null);
  const pinRef = useRef(pin);
  const classNameRef = useRef(initialClassName);

  pinRef.current = pin;
  if (initialClassName) {
    classNameRef.current = initialClassName;
  }

  const sendJson = useCallback((obj) => {
    const ws = socketRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(obj));
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    if (!normalizedRoom || !pinRef.current) return undefined;

    const ws = new PartySocket({
      host: getPartyHost(),
      room: normalizedRoom.toLowerCase(),
    });
    socketRef.current = ws;

    ws.addEventListener('open', () => {
      setConnectionState('connected');
      ws.send(
        JSON.stringify({
          type: 'ADMIN_AUTH',
          pin: pinRef.current,
          className: classNameRef.current || undefined,
        })
      );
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

      if (msg.type === 'ADMIN_AUTH_OK') {
        setAuthStatus('authenticated');
        setAuthError('');
        if (msg.state) setRoomState(msg.state);
      } else if (msg.type === 'ADMIN_AUTH_ERROR') {
        setAuthStatus('error');
        setAuthError(msg.message || 'PIN Panitia KKN tidak valid.');
      } else if (msg.type === 'ROOM_STATE') {
        if (msg.state) setRoomState(msg.state);
      }
    });

    return () => {
      ws.close();
      socketRef.current = null;
    };
  }, [normalizedRoom]);

  const startGame = useCallback(() => {
    sendJson({ type: 'START_GAME' });
  }, [sendJson]);

  const toggleLock = useCallback(
    (nextLocked) => {
      sendJson({ type: 'TOGGLE_LOCK', isLocked: nextLocked });
    },
    [sendJson]
  );

  const kickParticipant = useCallback(
    (participantId) => {
      sendJson({ type: 'KICK_PARTICIPANT', participantId });
    },
    [sendJson]
  );

  const endRoom = useCallback(() => {
    sendJson({ type: 'END_ROOM' });
  }, [sendJson]);

  const updateClassName = useCallback(
    (className) => {
      sendJson({ type: 'UPDATE_CLASS_NAME', className });
    },
    [sendJson]
  );

  return {
    connectionState,
    authStatus,
    authError,
    roomState,
    startGame,
    toggleLock,
    kickParticipant,
    endRoom,
    updateClassName,
  };
}
