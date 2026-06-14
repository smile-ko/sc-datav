import { useEffect, useRef } from "react";

const useAnimationFrame = (
  callback: (timestamp: number) => void,
  running: boolean
) => {
  const savedCallback = useRef(callback); // Callback được truyền vào
  const requestId = useRef(0); // RequestId đang thực thi hiện tại

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    function tick(timestamp: number) {
      savedCallback.current(timestamp);
      if (running) {
        // Khi running=true, mới khởi động tiếp theo và lấy requestId mới nhất
        requestId.current = requestAnimationFrame(tick);
      }
    }

    if (running) {
      requestId.current = requestAnimationFrame(tick);

      return () => cancelAnimationFrame(requestId.current);
    }
  }, [running]);
};

export default useAnimationFrame;
