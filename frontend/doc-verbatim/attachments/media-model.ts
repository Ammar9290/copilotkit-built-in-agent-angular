// Multimodal Attachments — "Send media programmatically", verbatim (features/media/media-model.ts).
// https://docs.copilotkit.ai/angular/multimodal-attachments
// Quoted, not mounted: a Showcase excerpt. SampleSpec and MediaAgentMessage are never defined or
// imported on the page. Kept outside src/ so ng serve does not compile it.
export function createMultimodalMessage(
  spec: Pick<SampleSpec, "filename" | "mimeType" | "autoPrompt">,
  base64: string,
  size: number,
  id: string,
): MediaAgentMessage {
  return {
    id,
    role: "user",
    content: [
      { type: "text", text: spec.autoPrompt },
      {
        type: spec.mimeType === "application/pdf" ? "document" : "image",
        source: {
          type: "data",
          value: base64,
          mimeType: spec.mimeType,
        },
        metadata: { filename: spec.filename, size },
      },
    ],
  };
}
