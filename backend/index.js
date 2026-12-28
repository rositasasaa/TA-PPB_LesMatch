const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Data Siswa (List 1)
let siswaList = [
  { id: 1, nama: "Bima Sakti", kelas: "8 SMP", mapel: "Matematika", hari: "Senin & Rabu (16.00)", alamat: "Tembalang, Semarang", status: "Tersedia", preferensiGender: "Bebas", requestKhusus: "Tentor tegas dan disiplin, fokus persiapan ujian." },
  { id: 2, nama: "Nadia Putri", kelas: "5 SD", mapel: "Bahasa Inggris", hari: "Selasa & Kamis (15.30)", alamat: "Banyumanik, Semarang", status: "Tersedia", preferensiGender: "Perempuan", requestKhusus: "Tentor berhijab dan komunikatif dengan anak." },
  { id: 3, nama: "Raka Pratama", kelas: "11 SMA", mapel: "Fisika", hari: "Jumat (18.30)", alamat: "Pedurungan, Semarang", status: "Tersedia", preferensiGender: "Laki-laki", requestKhusus: "Lebih nyaman dibimbing tentor laki-laki." },
  { id: 4, nama: "Alya Rahmawati", kelas: "9 SMP", mapel: "Matematika", hari: "Senin & Kamis (17.00)", alamat: "Banyumanik, Semarang", status: "Tersedia", preferensiGender: "Perempuan", requestKhusus: "Tentor santai, adaptif, dan komunikatif." },
  { id: 5, nama: "Fajar Nugroho", kelas: "12 SMA", mapel: "Kimia", hari: "Selasa (16.30)", alamat: "Tembalang, Semarang", status: "Tersedia", preferensiGender: "Bebas", requestKhusus: "" },
  { id: 6, nama: "Salsabila Putri", kelas: "6 SD", mapel: "Bahasa Indonesia", hari: "Rabu (15.00)", alamat: "Semarang Selatan, Semarang", status: "Tersedia", preferensiGender: "Perempuan", requestKhusus: "Tentor sabar untuk anak yang aktif." },
  { id: 7, nama: "Kevin Wijaya", kelas: "10 SMA", mapel: "Bahasa Inggris", hari: "Sabtu (10.00)", alamat: "Pedurungan, Semarang", status: "Sedang Diajukan", preferensiGender: "Bebas", requestKhusus: "Persiapan tes IELTS dasar." },
  { id: 8, nama: "Larisa Anindita", kelas: "7 SMP", mapel: "IPA", hari: "Jumat (16.00)", alamat: "Gayamsari, Semarang", status: "Sudah Terisi", preferensiGender: "Bebas", requestKhusus: "Tentor sabar dan komunikatif untuk anak SMP.", tentorId: 3, namaTentor: "Kak Gilang" },
  { id: 9, nama: "Aditya Pratama", kelas: "8 SMP", mapel: "Matematika", hari: "Senin & Kamis (16.00)", alamat: "Tembalang, Semarang", status: "selesai", preferensiGender: "Laki-laki", requestKhusus: "", tentorId: 1, namaTentor: "Kak Dimas", tanggalSelesai: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString() }
];

// Data Tentor (List 2)
let tentorList = [
  { id: 1, nama: "Kak Dimas", keahlian: "Matematika & Fisika", domisili: "Tembalang", pengalaman: "2 Tahun Mengajar", gender: "Laki-laki" },
  { id: 2, nama: "Kak Sarah", keahlian: "Bahasa Inggris", domisili: "Banyumanik", pengalaman: "3 Tahun Mengajar", gender: "Perempuan" },
  { id: 3, nama: "Kak Gilang", keahlian: "IPA & Matematika SD", domisili: "Semarang Selatan", pengalaman: "1 Tahun Mengajar", gender: "Laki-laki" },
  { id: 4, nama: "Kak Renata", keahlian: "Kimia & Bahasa Indonesia", domisili: "Pedurungan", pengalaman: "2 Tahun Mengajar", gender: "Perempuan" }
];

// Data Pengajuan Ambil Siswa
let pengajuanList = [
  {
    id: 1,
    siswaId: 7,
    namaSiswa: "Kevin Wijaya",
    mapel: "Bahasa Inggris",
    namaTentor: "Kak Sarah",
    catatan: "Saya tersedia pada jadwal tersebut dan berpengalaman menyiapkan IELTS dasar.",
    status: "Menunggu Konfirmasi HRD",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 2,
    siswaId: 8,
    namaSiswa: "Larisa Anindita",
    mapel: "IPA",
    namaTentor: "Kak Gilang",
    tentorId: 3,
    catatan: "Pengajuan disetujui HRD. Jadwal belajar sudah dikonfirmasi dengan orang tua.",
    status: "Disetujui HRD",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 3,
    siswaId: 9,
    namaSiswa: "Aditya Pratama",
    mapel: "Matematika",
    namaTentor: "Kak Dimas",
    tentorId: 1,
    catatan: "Les selesai. Orang tua menyampaikan terima kasih atas pendampingan selama ini.",
    status: "selesai",
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const normalizeStatusValue = (value) => {
  const text = String(value || "").trim();
  const lower = text.toLowerCase();
  if (["selesai", "selesai les", "sudah selesai", "sudah selesai les", "completed", "complete", "done"].includes(lower)) {
    return "selesai";
  }
  return text;
};

const normalizeIdentity = (value = "") =>
  String(value || "").trim().replace(/\s+/g, " ").toLowerCase();

const isCompletedStatus = (status) => normalizeStatusValue(status) === "selesai";
const isApprovedStatus = (status) => String(status || "").toLowerCase().includes("disetujui");
const isFilledStatus = (status) => String(status || "").trim().toLowerCase() === "sudah terisi";

const readField = (body, fallback, keys) => {
  for (const key of keys) {
    if (body[key] !== undefined) return body[key];
  }
  return fallback;
};

const normalizeStudentPayload = (body, fallback = {}) => ({
  nama: body.nama !== undefined ? String(body.nama).trim() : fallback.nama,
  kelas: body.kelas !== undefined ? String(body.kelas).trim() : fallback.kelas,
  mapel: body.mapel !== undefined ? String(body.mapel).trim() : fallback.mapel,
  hari: body.hari !== undefined ? String(body.hari).trim() : fallback.hari,
  alamat: body.alamat !== undefined ? String(body.alamat).trim() : fallback.alamat,
  status: normalizeStatusValue(
    body.status !== undefined ? String(body.status).trim() : (fallback.status || "Tersedia")
  ),
  preferensiGender: body.preferensiGender !== undefined
    ? String(body.preferensiGender).trim()
    : (fallback.preferensiGender || "Bebas"),
  requestKhusus: body.requestKhusus !== undefined
    ? String(body.requestKhusus).trim()
    : (fallback.requestKhusus || ""),
  tentorId: readField(body, fallback.tentorId ?? null, ["tentorId", "tentor_id"]),
  namaTentor: String(
    readField(body, fallback.namaTentor || "", ["namaTentor", "nama_tentor"])
  ).trim(),
  tanggalSelesai: readField(
    body,
    fallback.tanggalSelesai ?? null,
    ["tanggalSelesai", "tanggal_selesai", "completedAt", "completed_at"]
  )
});

const normalizeTutorPayload = (body, fallback = {}) => ({
  nama: body.nama !== undefined ? String(body.nama).trim() : fallback.nama,
  keahlian: body.keahlian !== undefined ? String(body.keahlian).trim() : fallback.keahlian,
  domisili: body.domisili !== undefined ? String(body.domisili).trim() : fallback.domisili,
  pengalaman: body.pengalaman !== undefined ? String(body.pengalaman).trim() : fallback.pengalaman,
  gender: body.gender !== undefined ? String(body.gender).trim() : (fallback.gender || "Bebas"),
  foto_url: body.foto_url !== undefined
    ? String(body.foto_url).trim()
    : (body.fotoUrl !== undefined ? String(body.fotoUrl).trim() : (fallback.foto_url || ""))
});

const pengajuanMatchesStudent = (pengajuan, student) => {
  if (!pengajuan || !student) return false;
  if (pengajuan.siswaId !== null && pengajuan.siswaId !== undefined) {
    return String(pengajuan.siswaId) === String(student.id);
  }
  return normalizeIdentity(pengajuan.namaSiswa) === normalizeIdentity(student.nama);
};

const findStudentForPengajuan = (pengajuan) => {
  if (!pengajuan) return null;
  if (pengajuan.siswaId !== null && pengajuan.siswaId !== undefined) {
    const byId = siswaList.find(s => String(s.id) === String(pengajuan.siswaId));
    if (byId) return byId;
  }
  return (
    siswaList.find(
      s => normalizeIdentity(s.nama) === normalizeIdentity(pengajuan.namaSiswa)
    ) || null
  );
};

const pengajuanMatchesTutor = (pengajuan, tentor) => {
  if (!pengajuan || !tentor) return false;
  if (pengajuan.tentorId !== null && pengajuan.tentorId !== undefined) {
    if (String(pengajuan.tentorId) === String(tentor.id)) return true;
  }
  return normalizeIdentity(pengajuan.namaTentor) === normalizeIdentity(tentor.nama);
};

const studentMatchesTutor = (student, tentor) => {
  if (!student || !tentor) return false;
  if (student.tentorId !== null && student.tentorId !== undefined) {
    if (String(student.tentorId) === String(tentor.id)) return true;
  }
  return normalizeIdentity(student.namaTentor) === normalizeIdentity(tentor.nama);
};

const completeStudentAssignment = (student, requestedTutorId, requestedTutorName) => {
  const activePengajuan = pengajuanList.filter(
    (pengajuan) =>
      pengajuanMatchesStudent(pengajuan, student) &&
      isApprovedStatus(pengajuan.status)
  );

  const tutor =
    tentorList.find(t => String(t.id) === String(requestedTutorId)) ||
    tentorList.find(t => String(t.id) === String(student.tentorId)) ||
    tentorList.find(
      t => normalizeIdentity(t.nama) === normalizeIdentity(requestedTutorName)
    ) ||
    tentorList.find(
      t =>
        normalizeIdentity(t.nama) ===
        normalizeIdentity(activePengajuan[0]?.namaTentor || student.namaTentor)
    ) ||
    null;

  const tutorId = tutor?.id ?? requestedTutorId ?? student.tentorId ?? activePengajuan[0]?.tentorId ?? null;
  const tutorName =
    tutor?.nama || requestedTutorName || student.namaTentor || activePengajuan[0]?.namaTentor || "";
  const completedAt = new Date().toISOString();

  student.status = "selesai";
  student.tentorId = tutorId;
  student.namaTentor = tutorName;
  student.tanggalSelesai = completedAt;

  const completedPengajuan = activePengajuan.map((pengajuan) => {
    pengajuan.status = "selesai";
    pengajuan.tentorId = tutorId;
    pengajuan.completedAt = completedAt;
    return pengajuan;
  });

  return { completedAt, tutorId, tutorName, completedPengajuan };
};

// Endpoint List & Detail Siswa
app.get('/api/siswa', (req, res) => res.json(siswaList));
app.get('/api/siswa/:id', (req, res) => {
  const item = siswaList.find(s => s.id == req.params.id);
  item ? res.json(item) : res.status(404).json({ message: "Siswa tidak ditemukan" });
});
app.post('/api/siswa', (req, res) => {
  const { nama, mapel } = req.body;
  if (!nama || !mapel) {
    return res.status(400).json({ message: "Nama dan mata pelajaran wajib diisi" });
  }
  const nextId = siswaList.length > 0 ? Math.max(...siswaList.map(s => Number(s.id) || 0)) + 1 : 1;
  const baru = {
    id: nextId,
    ...normalizeStudentPayload(req.body, { status: "Tersedia" })
  };
  siswaList.push(baru);
  res.status(201).json(baru);
});
const updateStudentHandler = (req, res) => {
  const index = siswaList.findIndex(s => s.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Siswa tidak ditemukan" });
  }
  const current = siswaList[index];
  const updated = {
    ...current,
    ...normalizeStudentPayload(req.body, current),
    id: current.id
  };
  siswaList[index] = updated;

  // Allow "status": "selesai" through the regular PATCH/PUT route too. This
  // closes the active application and frees the tutor slot in one step.
  if (isCompletedStatus(updated.status) && !isCompletedStatus(current.status)) {
    completeStudentAssignment(
      updated,
      req.body.tentorId ?? req.body.tentor_id ?? updated.tentorId,
      req.body.namaTentor ?? req.body.nama_tentor ?? updated.namaTentor
    );
  }

  res.json(updated);
};
app.patch('/api/siswa/:id', updateStudentHandler);
app.put('/api/siswa/:id', updateStudentHandler);

const completeStudentHandler = (req, res) => {
  const student = siswaList.find(s => s.id == req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Siswa tidak ditemukan" });
  }

  const { completedAt, completedPengajuan, tutorId, tutorName } =
    completeStudentAssignment(
      student,
      req.body?.tentorId ?? req.body?.tentor_id ?? null,
      req.body?.namaTentor ?? req.body?.nama_tentor ?? ""
    );

  res.json({
    siswa: student,
    pengajuan: completedPengajuan[0] || null,
    pengajuanTerselesaikan: completedPengajuan.length,
    completedAt,
    tutorId,
    tutorName
  });
};
app.patch('/api/siswa/:id/selesai', completeStudentHandler);
app.put('/api/siswa/:id/selesai', completeStudentHandler);

app.delete('/api/siswa/:id', (req, res) => {
  const index = siswaList.findIndex(s => s.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Siswa tidak ditemukan" });
  }
  siswaList.splice(index, 1);
  res.json({ id: req.params.id });
});

// Endpoint List & Detail Tentor
app.get('/api/tentor', (req, res) => res.json(tentorList));
app.get('/api/tentor/:id', (req, res) => {
  const tentor = tentorList.find(t => t.id == req.params.id);
  if (!tentor) {
    return res.status(404).json({ message: "Tentor tidak ditemukan" });
  }

  const activeStudents = [];
  const historyStudents = [];
  const seenActive = new Set();
  const seenHistory = new Set();

  const addActive = (student) => {
    if (!student) return;
    const key = String(student.id ?? student.nama);
    if (seenActive.has(key)) return;
    seenActive.add(key);
    activeStudents.push(student);
  };

  const addHistory = (student, pengajuan) => {
    if (student) {
      const key = String(student.id ?? student.nama);
      if (seenHistory.has(key)) return;
      seenHistory.add(key);
      historyStudents.push({
        ...student,
        tanggalSelesai: student.tanggalSelesai || pengajuan?.completedAt || null,
        completedAt: student.tanggalSelesai || pengajuan?.completedAt || null
      });
      return;
    }

    if (!pengajuan) return;
    const key = String(pengajuan.siswaId ?? pengajuan.namaSiswa);
    if (seenHistory.has(key)) return;
    seenHistory.add(key);
    historyStudents.push({
      id: pengajuan.siswaId ?? pengajuan.id,
      nama: pengajuan.namaSiswa,
      kelas: "-",
      mapel: pengajuan.mapel,
      hari: "-",
      status: "selesai",
      namaTentor: pengajuan.namaTentor,
      tentorId: pengajuan.tentorId ?? tentor.id,
      tanggalSelesai: pengajuan.completedAt || null,
      completedAt: pengajuan.completedAt || null
    });
  };

  siswaList.forEach((student) => {
    if (!studentMatchesTutor(student, tentor)) return;
    if (isCompletedStatus(student.status)) {
      addHistory(student, null);
    } else if (isFilledStatus(student.status)) {
      addActive(student);
    }
  });

  pengajuanList.forEach((pengajuan) => {
    if (!pengajuanMatchesTutor(pengajuan, tentor)) return;
    const student = findStudentForPengajuan(pengajuan);
    if (isCompletedStatus(pengajuan.status)) {
      addHistory(student, pengajuan);
    } else if (isApprovedStatus(pengajuan.status)) {
      addActive(student);
    }
  });

  res.json({
    ...tentor,
    siswa_aktif: activeStudents,
    beban_mengajar: activeStudents.length,
    riwayat_siswa: historyStudents
  });
});
app.post('/api/tentor', (req, res) => {
  const { nama, keahlian } = req.body;
  if (!nama || !keahlian) {
    return res.status(400).json({ message: "Nama dan keahlian wajib diisi" });
  }
  const nextId = tentorList.length > 0 ? Math.max(...tentorList.map(t => Number(t.id) || 0)) + 1 : 1;
  const baru = {
    id: nextId,
    ...normalizeTutorPayload(req.body)
  };
  tentorList.push(baru);
  res.status(201).json(baru);
});
app.patch('/api/tentor/:id', (req, res) => {
  const index = tentorList.findIndex(t => t.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Tentor tidak ditemukan" });
  }
  const updated = {
    ...tentorList[index],
    ...normalizeTutorPayload(req.body, tentorList[index]),
    id: tentorList[index].id
  };
  tentorList[index] = updated;
  res.json(updated);
});
app.delete('/api/tentor/:id', (req, res) => {
  const index = tentorList.findIndex(t => t.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Tentor tidak ditemukan" });
  }
  tentorList.splice(index, 1);
  res.json({ id: req.params.id });
});

// Endpoint Pengajuan Ambil Siswa ke HRD
app.get('/api/pengajuan', (req, res) => res.json(pengajuanList));
app.post('/api/pengajuan', (req, res) => {
  const { siswaId, namaSiswa, mapel, namaTentor, catatan, status } = req.body;
  const baru = {
    id: Date.now(),
    siswaId,
    namaSiswa,
    mapel,
    namaTentor,
    tentorId: req.body.tentorId ?? req.body.tentor_id ?? null,
    catatan: catatan || '',
    status: normalizeStatusValue(status || "Menunggu Konfirmasi HRD"),
    createdAt: new Date().toISOString(),
    completedAt: null
  };
  pengajuanList.push(baru);
  res.status(201).json(baru);
});

const updatePengajuanHandler = (req, res) => {
  const index = pengajuanList.findIndex(p => String(p.id) === String(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Pengajuan tidak ditemukan" });
  }
  const current = pengajuanList[index];
  const nextStatus = req.body.status !== undefined
    ? normalizeStatusValue(req.body.status)
    : current.status;
  const updated = {
    ...current,
    ...req.body,
    status: nextStatus,
    tentorId:
      req.body.tentorId !== undefined
        ? req.body.tentorId
        : req.body.tentor_id !== undefined
          ? req.body.tentor_id
          : current.tentorId ?? null,
    completedAt:
      req.body.completedAt !== undefined
        ? req.body.completedAt
        : req.body.completed_at !== undefined
          ? req.body.completed_at
          : nextStatus === "selesai"
            ? current.completedAt || new Date().toISOString()
            : current.completedAt ?? null,
    id: current.id
  };
  pengajuanList[index] = updated;

  if (updated.status === "selesai") {
    const student = findStudentForPengajuan(updated);
    if (student && !isCompletedStatus(student.status)) {
      completeStudentAssignment(
        student,
        updated.tentorId,
        updated.namaTentor
      );
    }
  }

  res.json(updated);
};
app.patch('/api/pengajuan/:id', updatePengajuanHandler);
app.put('/api/pengajuan/:id', updatePengajuanHandler);

const completePengajuanHandler = (req, res) => {
  const pengajuan = pengajuanList.find(
    p => String(p.id) === String(req.params.id)
  );
  if (!pengajuan) {
    return res.status(404).json({ message: "Pengajuan tidak ditemukan" });
  }

  const student = findStudentForPengajuan(pengajuan);
  if (student) {
    const result = completeStudentAssignment(
      student,
      pengajuan.tentorId,
      pengajuan.namaTentor
    );
    res.json({
      siswa: student,
      pengajuan: result.completedPengajuan[0] || pengajuan,
      completedAt: result.completedAt
    });
    return;
  }

  pengajuan.status = "selesai";
  pengajuan.completedAt = new Date().toISOString();
  res.json({ siswa: null, pengajuan, completedAt: pengajuan.completedAt });
};
app.patch('/api/pengajuan/:id/selesai', completePengajuanHandler);
app.put('/api/pengajuan/:id/selesai', completePengajuanHandler);

app.delete('/api/pengajuan/:id', (req, res) => {
  const index = pengajuanList.findIndex(p => String(p.id) === String(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Pengajuan tidak ditemukan" });
  }
  pengajuanList.splice(index, 1);
  res.json({ id: req.params.id });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API berjalan di http://localhost:${PORT}`));
