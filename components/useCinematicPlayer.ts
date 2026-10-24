"use client";

import {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import { useReducedMotion, usePageVisible } from "./useMotionPreference";

type State = {
  index: number;
  mounted: number[];
  ready: number[];
  pending: number | null;
  playing: boolean;
  inView: boolean;
  failed: boolean;
};
type Action =
  | { type: "request"; index: number }
  | { type: "ready"; index: number }
  | { type: "visibility"; visible: boolean }
  | { type: "play"; playing: boolean }
  | { type: "error" };
const append = (values: number[], value: number) =>
  values.includes(value) ? values : [...values, value];

function reducerFor(count: number) {
  const commit = (state: State, index: number) => ({
    ...state,
    index,
    pending: null,
    failed: false,
    mounted: append(state.mounted, (index + 1) % count),
  });
  return (state: State, action: Action): State => {
    if (action.type === "request") {
      if (action.index === state.index) return state;
      return state.ready.includes(action.index)
        ? commit(state, action.index)
        : {
            ...state,
            mounted: append(state.mounted, action.index),
            pending: action.index,
          };
    }
    if (action.type === "ready") {
      const next = { ...state, ready: append(state.ready, action.index) };
      if (state.pending === action.index) return commit(next, action.index);
      return action.index === state.index
        ? { ...next, mounted: append(next.mounted, (state.index + 1) % count) }
        : next;
    }
    if (action.type === "play") return { ...state, playing: action.playing };
    if (action.type === "visibility")
      return { ...state, inView: action.visible };
    return { ...state, pending: null, playing: false, failed: true };
  };
}

/** Decodes adjacent photographs before a dissolve, with persistent user/lifecycle pauses. */
export function useCinematicPlayer(
  count: number,
  autoplay = true,
  interval = 6500,
) {
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [state, dispatch] = useReducer(reducerFor(count), {
    index: 0,
    mounted: [0],
    ready: [],
    pending: null,
    playing: autoplay && count > 1,
    inView: false,
    failed: false,
  });
  const root = useRef<HTMLElement | null>(null);
  const progress = useRef<HTMLSpanElement | null>(null);
  const animation = useRef<Animation | null>(null);
  const entered = useRef(false);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const running =
    state.playing &&
    state.inView &&
    pageVisible &&
    !reduced &&
    state.ready.includes(state.index) &&
    count > 1;
  const runningRef = useRef(running);
  const latest = useRef(state);
  useEffect(() => {
    runningRef.current = running;
    latest.current = state;
  });
  const pause = useCallback(
    () => dispatch({ type: "play", playing: false }),
    [],
  );
  const request = useCallback(
    (index: number, manual = true) => {
      if (manual) pause();
      dispatch({ type: "request", index: (index + count) % count });
    },
    [count, pause],
  );
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        dispatch({ type: "visibility", visible: entry.isIntersecting });
        if (!entry.isIntersecting && entered.current) pause();
        if (entry.isIntersecting) entered.current = true;
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    const visibility = () => {
      if (document.hidden) pause();
    };
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const motionChanged = () => {
      if (motionPreference.matches) pause();
    };
    motionChanged();
    motionPreference.addEventListener("change", motionChanged);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("suncity:gallery-open", pause);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", motionChanged);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("suncity:gallery-open", pause);
    };
  }, [pause]);
  useEffect(() => {
    if (!progress.current || count < 2 || reduced) return;
    const player = progress.current.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: interval, fill: "forwards", easing: "linear" },
    );
    animation.current = player;
    player.pause();
    player.onfinish = () => {
      if (runningRef.current)
        request((latest.current.index + 1) % count, false);
    };
    return () => {
      player.cancel();
      animation.current = null;
    };
  }, [state.index, count, interval, reduced, request]);
  useEffect(() => {
    if (running) {
      if (animation.current?.playState === "finished")
        animation.current.currentTime = 0;
      animation.current?.play();
    } else animation.current?.pause();
  }, [running, state.index, reduced]);

  function pointerDown(event: PointerEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest("a,button"))
      return;
    pointer.current = { x: event.clientX, y: event.clientY };
  }
  function pointerUp(event: PointerEvent<HTMLElement>) {
    if (!pointer.current) return;
    const deltaX = event.clientX - pointer.current.x;
    const deltaY = event.clientY - pointer.current.y;
    pointer.current = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3)
      request(state.index + (deltaX < 0 ? 1 : -1));
  }
  return {
    state,
    root,
    progress,
    running,
    reduced,
    request,
    pause,
    loaded: (index: number) => dispatch({ type: "ready", index }),
    failed: () => dispatch({ type: "error" }),
    play: () => dispatch({ type: "play", playing: true }),
    gestureProps: {
      onPointerDown: pointerDown,
      onPointerUp: pointerUp,
      onPointerCancel: () => {
        pointer.current = null;
      },
      onFocusCapture: pause,
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          request(state.index + (event.key === "ArrowLeft" ? -1 : 1));
        }
      },
    },
  };
}
