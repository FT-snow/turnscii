import type { StudioSettings } from "@/lib/types";
import { convertToAscii } from "@/lib/ascii/convert";

type WorkerPayload = {
  imageData: ImageData;
  settings: StudioSettings;
};

self.onmessage = (event: MessageEvent<WorkerPayload>) => {
  const { imageData, settings } = event.data;
  const output = convertToAscii(imageData, settings);
  self.postMessage(output);
};
