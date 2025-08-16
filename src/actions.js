export const MOTION_CLICK = "MOTION_CLICK";
export const RESTART_GAME = "RESTART_GAME";

export const motionClick = (index) => ({ type: MOTION_CLICK, index });
export const restartGame = () => ({ type: RESTART_GAME });