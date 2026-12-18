export type ImageSize =
  | 'square_hd'
  | 'square'
  | 'portrait_4_3'
  | 'portrait_16_9'
  | 'landscape_4_3'
  | 'landscape_16_9';

/**
 * Builds a URL for the platform image generation service from a text prompt.
 * Used for illustrative homepage artwork until real community photography is uploaded.
 */
export function generatedImage(prompt: string, size: ImageSize = 'landscape_4_3'): string {
  return `https://coresg-normal.trae.ai/api/ide/v1/tool_text_to_image?prompt=${encodeURIComponent(
    prompt,
  )}&image_size=${size}`;
}
