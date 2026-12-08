function escapeCsvCell(val) {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Mengonversi daftar peserta room menjadi file .csv yang kompatibel dengan Excel/Google Sheets
 * (dengan UTF-8 BOM agar karakter bahasa Indonesia tampil sempurna di Excel).
 */
export function exportRoomToCsv({ roomCode, className, participants }) {
  const headers = [
    'No',
    'Nama Siswa',
    'Gender',
    'Status',
    'Progres (%)',
    'Tahap Saat Ini',
    'Kode Fakultas',
    'Fakultas Rekomendasi',
    'Julukan Profesi',
    'Peran Pensi',
    'Match (%)',
    'Waktu Selesai',
  ];

  const rows = participants.map((p, index) => {
    const pct = Math.round(((p.step || 0) / (p.totalSteps || 17)) * 100);
    const finishedTime = p.finishedAt
      ? new Date(p.finishedAt).toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      : '-';

    return [
      index + 1,
      p.name,
      p.gender === 'p' ? 'Perempuan' : 'Laki-laki',
      p.finished ? 'Selesai' : p.connected ? 'Mengerjakan' : 'Terputus',
      `${pct}%`,
      p.stageLabel || '-',
      p.result?.winnerId || '-',
      p.result?.facultyName || '-',
      p.result?.title || '-',
      p.result?.pensiRole || '-',
      p.result?.matchPercent ? `${p.result.matchPercent}%` : '-',
      finishedTime,
    ];
  });

  const csvLines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];

  const bom = '\uFEFF';
  const blob = new Blob([bom + csvLines.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  });

  const safeClass = (className || roomCode || 'kelas')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const dateStr = new Date().toISOString().slice(0, 10);
  const fileName = `Rekap-MabaVibe-${safeClass}-${dateStr}.csv`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
