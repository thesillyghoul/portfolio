export interface StatusInstance {
  id: string;
  message: string;
  visible: boolean;
  timers?: {
    hide: number;
    remove: number;
  };
}
