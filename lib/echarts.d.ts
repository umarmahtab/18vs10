declare module "echarts/dist/echarts.common.min.js" {
  export function init(container: HTMLElement): {
    setOption(options: Record<string, unknown>): void;
    dispose(): void;
    resize(): void;
  };
}
