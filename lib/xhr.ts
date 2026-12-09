/** POST a form with upload progress (fetch cannot report upload progress). */
export function postForm(url: string, body: FormData, onProgress?: (share: number) => void) {
  return new Promise<{ ok: boolean; data: { ok?: boolean; message?: string; errors?: Record<string, string> } }>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.responseType = "text";
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress?.(e.loaded / e.total);
    };
    xhr.upload.onload = () => onProgress?.(1);
    xhr.onload = () => {
      let data = {};
      try {
        data = JSON.parse(xhr.responseText);
      } catch {}
      resolve({ ok: xhr.status >= 200 && xhr.status < 300, data });
    };
    xhr.onerror = () => reject(new Error("network"));
    xhr.send(body);
  });
}

export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
