/**
 * Utilities for persistent, shareable PDF & external evidence links.
 * Never uses URL.createObjectURL() or ephemeral blobs that break for other viewers.
 */

export interface ResolvedPdfInfo {
  isConfigured: boolean;
  isValid: boolean;
  isBlobRejected: boolean;
  originalUrl: string;
  embedUrl: string;
  openUrl: string;
  downloadUrl: string;
  sourceType: 'google-drive' | 'static-pdf' | 'external-url' | 'none';
  helperMessage: string;
}

function isSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('blob:') || trimmed.startsWith('data:')) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function extractGoogleDriveFileId(rawUrl: string): string | null {
  const url = rawUrl.trim();
  const patterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)\/(?:view|preview|edit)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) {
      return match[1];
    }
  }
  return null;
}

export function resolvePdfUrl(rawUrl: string | undefined | null): ResolvedPdfInfo {
  const trimmed = (rawUrl ?? '').trim();

  if (!trimmed) {
    return {
      isConfigured: false,
      isValid: false,
      isBlobRejected: false,
      originalUrl: '',
      embedUrl: '',
      openUrl: '',
      downloadUrl: '',
      sourceType: 'none',
      helperMessage:
        'Chưa gắn URL PDF công khai. Bạn có thể xem bản dự phòng (tóm tắt & minh họa) hoặc mở mục Chỉnh sửa để dán link Google Drive / PDF tĩnh.',
    };
  }

  if (trimmed.startsWith('blob:') || trimmed.startsWith('data:')) {
    return {
      isConfigured: true,
      isValid: false,
      isBlobRejected: true,
      originalUrl: trimmed,
      embedUrl: '',
      openUrl: '',
      downloadUrl: '',
      sourceType: 'none',
      helperMessage:
        'Hệ thống đã chặn link tạm (blob:/data:) vì giảng viên hoặc bạn bè sẽ bị mất file khi mở link chia sẻ. Vui lòng dùng link Google Drive công khai hoặc file tĩnh trong /public.',
    };
  }

  if (!isSafeUrl(trimmed)) {
    return {
      isConfigured: true,
      isValid: false,
      isBlobRejected: false,
      originalUrl: trimmed,
      embedUrl: '',
      openUrl: '',
      downloadUrl: '',
      sourceType: 'none',
      helperMessage:
        'URL PDF chưa hợp lệ (cần bắt đầu bằng https://, http:// hoặc đường dẫn tĩnh /pdf/...).',
    };
  }

  const lower = trimmed.toLowerCase();
  if (lower.includes('drive.google.com')) {
    const fileId = extractGoogleDriveFileId(trimmed);
    if (fileId) {
      return {
        isConfigured: true,
        isValid: true,
        isBlobRejected: false,
        originalUrl: trimmed,
        embedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
        openUrl: `https://drive.google.com/file/d/${fileId}/view?usp=sharing`,
        downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
        sourceType: 'google-drive',
        helperMessage:
          'Link Google Drive đã được tự động chuyển sang định dạng /preview để nhúng ổn định. Nhớ bật quyền "Bất kỳ ai có liên kết đều có thể xem".',
      };
    }
  }

  if (lower.endsWith('.pdf') || trimmed.startsWith('/')) {
    return {
      isConfigured: true,
      isValid: true,
      isBlobRejected: false,
      originalUrl: trimmed,
      embedUrl: trimmed,
      openUrl: trimmed,
      downloadUrl: trimmed,
      sourceType: 'static-pdf',
      helperMessage: 'Đang nhúng trực tiếp file PDF từ đường dẫn tĩnh công khai.',
    };
  }

  return {
    isConfigured: true,
    isValid: true,
    isBlobRejected: false,
    originalUrl: trimmed,
    embedUrl: trimmed,
    openUrl: trimmed,
    downloadUrl: trimmed,
    sourceType: 'external-url',
    helperMessage:
      'Nếu trang đích chặn nhúng iframe, hãy nhấn nút "Mở tab mới" hoặc dùng bản dự phòng minh họa bên dưới.',
  };
}
