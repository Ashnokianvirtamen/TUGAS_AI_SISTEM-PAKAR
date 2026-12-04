export const SYMPTOM_CATEGORIES = [
  { id: 'suhu', label: 'Suhu & Pendinginan', description: 'Indikasi panas berlebih dan aliran udara' },
  { id: 'komponen', label: 'Beban CPU, GPU & Daya', description: 'Pemanfaatan prosesor, kartu grafis, dan suplai listrik' },
  { id: 'memori', label: 'RAM, VRAM & Penyimpanan', description: 'Kapasitas memori sistem, memori grafis, dan kecepatan disk' },
  { id: 'software', label: 'Driver, OS & Latar Belakang', description: 'Perangkat lunak, driver GPU, dan proses sistem' },
  { id: 'grafis', label: 'Pengaturan Game & Visual', description: 'Konfigurasi kualitas grafis dan resolusi di dalam game' },
];

export const USER_CERTAINTY_LEVELS = [
  { value: 0, label: 'Tidak', shortLabel: 'Tidak', description: 'Gejala tidak terjadi' },
  { value: 0.2, label: 'Kurang Yakin', shortLabel: '0.2', description: 'Mungkin sedikit terasa' },
  { value: 0.4, label: 'Cukup Yakin', shortLabel: '0.4', description: 'Kadang-kadang terjadi' },
  { value: 0.6, label: 'Yakin', shortLabel: '0.6', description: 'Sering terjadi saat bermain' },
  { value: 0.8, label: 'Sangat Yakin', shortLabel: '0.8', description: 'Hampir selalu terjadi' },
  { value: 1.0, label: 'Pasti', shortLabel: '1.0', description: 'Terbukti jelas & konsisten' },
];

export const SYMPTOMS = [
  {
    id: 'G01',
    category: 'suhu',
    question: 'Suhu CPU atau GPU mencapai di atas 85°C–95°C saat bermain game',
    hint: 'Dapat dicek menggunakan MSI Afterburner, HWInfo64, atau Task Manager (tab Performance untuk GPU).',
  },
  {
    id: 'G02',
    category: 'suhu',
    question: 'FPS awalnya lancar saat baru mulai main, tetapi turun drastis setelah 10–30 menit',
    hint: 'Pola penurunan bertahap seiring waktu biasanya menandakan akumulasi panas (heat soak).',
  },
  {
    id: 'G03',
    category: 'suhu',
    question: 'Kipas CPU, GPU, atau casing berputar sangat bising atau justru melambat/berhenti',
    hint: 'Perhatikan suara kipas atau cek RPM kipas melalui software monitoring.',
  },
  {
    id: 'G04',
    category: 'komponen',
    question: 'Penggunaan CPU selalu 95%–100% sementara penggunaan GPU rendah (di bawah 65%)',
    hint: 'Cek overlay MSI Afterburner atau Task Manager saat berada di area ramai dalam game.',
  },
  {
    id: 'G05',
    category: 'komponen',
    question: 'Penggunaan GPU selalu mentok 99%–100% namun FPS tetap rendah',
    hint: 'Menandakan kartu grafis bekerja pada batas maksimal kemampuannya untuk beban grafis saat ini.',
  },
  {
    id: 'G06',
    category: 'komponen',
    question: 'FPS tetap rendah atau tertahan meski pengaturan grafis sudah diturunkan ke Low',
    hint: 'Jika menurunkan grafis tidak menaikkan FPS secara signifikan, biasanya CPU atau limitasi sistem yang menahan performa.',
  },
  {
    id: 'G07',
    category: 'memori',
    question: 'Penggunaan RAM sistem mencapai 90%–100% ketika game berjalan',
    hint: 'Cek di Task Manager > Performance > Memory. Perhatikan juga jika pagefile/disk ikut melonjak.',
  },
  {
    id: 'G08',
    category: 'memori',
    question: 'Terjadi patah-patah (stuttering/micro-freeze) saat berpindah area baru atau memutar kamera',
    hint: 'Frame time melonjak sesaat lalu normal kembali ketika aset atau area baru dimuat.',
  },
  {
    id: 'G09',
    category: 'memori',
    question: 'Game sering crash, force close, atau muncul pesan "Out of Memory / Out of Video Memory"',
    hint: 'Terjadi terutama di game open-world atau setelah bermain dalam durasi cukup lama.',
  },
  {
    id: 'G10',
    category: 'software',
    question: 'Muncul artefak visual, layar berkedip, atau error "Display driver stopped responding"',
    hint: 'Tampilan layar sempat hitam sesaat atau muncul glitch warna sebelum FPS anjlok.',
  },
  {
    id: 'G11',
    category: 'software',
    question: 'Penurunan FPS baru muncul setelah update Windows, update game, atau instal driver baru',
    hint: 'Sebelumnya game berjalan lancar dengan pengaturan dan hardware yang sama.',
  },
  {
    id: 'G12',
    category: 'software',
    question: 'Driver GPU sudah lama tidak diperbarui atau ada konflik versi driver (misal habis ganti GPU)',
    hint: 'Cek versi driver di NVIDIA App / AMD Adrenalin / Intel Arc Control.',
  },
  {
    id: 'G13',
    category: 'memori',
    question: 'Game diinstal di HDD konvensional atau ruang kosong SSD tinggal di bawah 10%',
    hint: 'SSD yang hampir penuh kehilangan kecepatan tulis/baca dan cache secara signifikan.',
  },
  {
    id: 'G14',
    category: 'memori',
    question: 'Waktu loading map lama dan tekstur terlihat buram/lambat muncul (texture pop-in)',
    hint: 'Objek dalam game tampak polos terlebih dahulu beberapa detik sebelum detail teksturnya muncul.',
  },
  {
    id: 'G15',
    category: 'komponen',
    question: 'Clock speed CPU/GPU turun mendadak atau PC/laptop berjalan pada mode Power Saver',
    hint: 'Sering terjadi pada laptop gaming yang tidak terhubung charger atau Power Plan Windows tidak di Balanced/High Performance.',
  },
  {
    id: 'G16',
    category: 'komponen',
    question: 'PC sempat mati mendadak, restart, atau FPS drop parah saat efek ledakan/beban daya tinggi',
    hint: 'Daya PSU tidak stabil atau konektor daya GPU longgar dapat memicu throttling maupun shutdown.',
  },
  {
    id: 'G17',
    category: 'software',
    question: 'Banyak aplikasi aktif di latar belakang (browser banyak tab, overlay, perekam layar, RGB app)',
    hint: 'Aplikasi seperti Chrome, Discord Hardware Acceleration, atau Wallpaper Engine ikut memakan CPU/GPU/RAM.',
  },
  {
    id: 'G18',
    category: 'software',
    question: 'Penggunaan CPU atau Disk tetap tinggi (30%–80%) saat PC dalam keadaan idle tanpa game',
    hint: 'Bisa disebabkan Windows Update di latar belakang, indexing, bloatware, atau indikasi malware/crypto-miner.',
  },
  {
    id: 'G19',
    category: 'grafis',
    question: 'Kebutuhan VRAM di menu pengaturan game melebihi kapasitas VRAM kartu grafis',
    hint: 'Banyak game modern menampilkan bar estimasi pemakaian VRAM di menu Graphics Settings.',
  },
  {
    id: 'G20',
    category: 'grafis',
    question: 'Fitur grafis berat seperti Ray Tracing, Path Tracing, atau MSAA 8x/Render Scale >100% aktif',
    hint: 'Fitur ini dapat memangkas FPS hingga 40%–60% jika dijalankan tanpa DLSS/FSR atau GPU kelas atas.',
  },
];

export const CAUSES = [
  {
    id: 'P01',
    name: 'Thermal Throttling (Overheating CPU/GPU)',
    severity: 'Tinggi',
    summary: 'Prosesor atau kartu grafis menurunkan kecepatan clock secara otomatis karena suhu melewati batas aman.',
    description:
      'Ketika suhu CPU atau GPU menembus 85°C–95°C, sistem proteksi hardware memangkas clock speed dan voltase untuk mencegah kerusakan permanen. Akibatnya FPS yang awalnya lancar akan turun drastis dan terasa patah-patah setelah beberapa menit bermain.',
    tools: ['HWInfo64', 'MSI Afterburner', 'Core Temp'],
    solutions: [
      'Bersihkan debu pada kipas, heatsink, dan filter udara casing menggunakan kuas halus atau air duster.',
      'Ganti thermal paste CPU (dan thermal pad/paste GPU jika sudah lebih dari 2–3 tahun) dengan kualitas baik.',
      'Perbaiki airflow casing (pastikan ada kipas intake di depan dan exhaust di belakang/atas).',
      'Untuk laptop gaming, gunakan cooling pad atau penyangga agar ventilasi bawah tidak tertutup, serta atur kurva kipas ke mode turbo/maksimal.',
    ],
  },
  {
    id: 'P02',
    name: 'Hardware Bottleneck (Ketidakseimbangan CPU & GPU)',
    severity: 'Sedang',
    summary: 'Salah satu komponen (umumnya CPU atau GPU) mencapai beban 100% dan menahan kinerja komponen pasangannya.',
    description:
      'Bottleneck terjadi saat CPU tidak cukup cepat menyuplai data frame ke GPU (CPU 100%, GPU rendah), atau sebaliknya GPU sudah bekerja 100% sementara CPU masih santai. Pada kasus CPU bottleneck, menurunkan resolusi/grafis tidak banyak membantu.',
    tools: ['MSI Afterburner + RivaTuner', 'CapFrameX'],
    solutions: [
      'Jika CPU bottleneck: tutup aplikasi latar belakang, naikkan sedikit resolusi/kualitas grafis agar beban bergeser ke GPU, atau aktifkan Frame Generation jika didukung.',
      'Jika GPU bottleneck: turunkan resolusi render, aktifkan upscaler (DLSS / FSR / XeSS), dan kurangi kualitas Shadow serta Volumetric Lighting.',
      'Pastikan RAM berjalan pada konfigurasi Dual-Channel dan profil XMP/EXPO aktif di BIOS (sangat memengaruhi performa CPU).',
      'Pertimbangkan upgrade komponen yang menjadi penghambat utama jika spesifikasi sudah jauh tertinggal dari game target.',
    ],
  },
  {
    id: 'P03',
    name: 'Kekurangan Kapasitas RAM / Memory Leak',
    severity: 'Tinggi',
    summary: 'Kapasitas RAM fisik penuh sehingga Windows memindahkan data ke pagefile di disk yang jauh lebih lambat.',
    description:
      'Saat pemakaian RAM mendekati 90%–100%, sistem melakukan swapping ke SSD/HDD. Hal ini menimbulkan micro-stutter parah saat berpindah area, memutar kamera, hingga game crash dengan pesan Out of Memory.',
    tools: ['Windows Task Manager', 'RAMMap (Sysinternals)'],
    solutions: [
      'Tutup browser (Chrome/Edge), launcher game lain, dan aplikasi berat sebelum meluncurkan game.',
      'Tambahkan kapasitas RAM (minimal 16 GB Dual-Channel untuk game modern, 32 GB untuk game berat/modded).',
      'Pastikan Pagefile (Virtual Memory) Windows dikelola otomatis pada drive SSD yang masih memiliki ruang kosong.',
      'Restart game secara berkala jika game memiliki bug memory leak yang membuat pemakaian RAM terus naik seiring waktu.',
    ],
  },
  {
    id: 'P04',
    name: 'Driver GPU Bermasalah, Usang, atau Korup',
    severity: 'Sedang',
    summary: 'Konflik versi driver, shader cache rusak, atau driver usang mengganggu komunikasi antara game dan GPU.',
    description:
      'Update OS atau pergantian driver yang tidak bersih sering meninggalkan file cache korup. Dampaknya meliputi stutter parah di game DX12/Vulkan, artefak visual, driver crash, hingga penurunan FPS mendadak setelah pembaruan.',
    tools: ['Display Driver Uninstaller (DDU)', 'NVIDIA App / AMD Adrenalin'],
    solutions: [
      'Lakukan clean install driver GPU menggunakan Display Driver Uninstaller (DDU) di Windows Safe Mode, lalu instal driver versi stabil terbaru.',
      'Bersihkan Shader Cache GPU melalui pengaturan driver (NVIDIA Control Panel / AMD Adrenalin) atau Disk Cleanup Windows.',
      'Jika penurunan FPS terjadi tepat setelah update driver terbaru, lakukan rollback ke versi driver sebelumnya yang terbukti stabil.',
      'Pastikan DirectX dan Microsoft Visual C++ Redistributable terinstal lengkap.',
    ],
  },
  {
    id: 'P05',
    name: 'Storage Lambat atau SSD Hampir Penuh',
    severity: 'Sedang',
    summary: 'Kecepatan baca/tulis penyimpanan tidak mampu mengimbangi streaming aset dan tekstur game modern.',
    description:
      'Game modern melakukan streaming tekstur dan geometri secara real-time. Memasang game di HDD mekanik atau di SSD yang kapasitas kosongnya kurang dari 10% menyebabkan bottleneck I/O, loading lama, texture pop-in, dan stutter saat eksplorasi.',
    tools: ['CrystalDiskInfo', 'CrystalDiskMark', 'Windows Defragment & Optimize'],
    solutions: [
      'Pindahkan instalasi game dari HDD ke SSD (disarankan NVMe SSD untuk game open-world modern).',
      'Sisakan minimal 15%–20% ruang kosong pada SSD agar controller SSD dan fitur TRIM bekerja optimal.',
      'Periksa kesehatan drive menggunakan CrystalDiskInfo untuk memastikan tidak ada bad sector atau suhu SSD berlebih.',
      'Aktifkan fitur TRIM pada SSD atau lakukan defragmentasi rutin khusus jika masih memakai HDD.',
    ],
  },
  {
    id: 'P06',
    name: 'Limitasi Daya (Power Plan / PSU Tidak Memadai)',
    severity: 'Tinggi',
    summary: 'Komponen tidak memperoleh suplai daya stabil atau dibatasi oleh profil penghematan daya sistem.',
    description:
      'Mode Power Saver pada Windows, baterai laptop yang tidak tercolok charger, atau PSU PC yang dayanya mepet/sudah melemah menyebabkan CPU dan GPU menurunkan clock speed secara paksa, bahkan memicu restart mendadak.',
    tools: ['Windows Power Options', 'HWInfo64 (Power Sensors)'],
    solutions: [
      'Ubah Windows Power Plan ke Balanced (modern AMD/Intel) atau High Performance, dan matikan mode Battery Saver.',
      'Untuk laptop gaming, wajib colokkan charger asli saat bermain dan pilih profil Performance/Turbo di software bawaan laptop.',
      'Periksa kabel daya PCIe GPU (pastikan tidak memakai 1 kabel daisy-chain jika GPU butuh 2 konektor terpisah).',
      'Evaluasi kapasitas PSU PC; gunakan PSU bersertifikasi 80+ dengan watt yang mencukupi total TDP CPU + GPU.',
    ],
  },
  {
    id: 'P07',
    name: 'Beban Aplikasi Latar Belakang & Bloatware/Malware',
    severity: 'Rendah',
    summary: 'Proses di luar game memakan porsi CPU, RAM, dan disk I/O yang seharusnya dipakai untuk merender frame.',
    description:
      'Aplikasi overlay, perekam otomatis (instant replay), tab browser aktif, software RGB, Windows Update, atau malware/adware dapat mencuri siklus CPU dan mengganggu penjadwalan thread game sehingga frame time menjadi tidak stabil.',
    tools: ['Task Manager', 'Autoruns (Sysinternals)', 'Windows Security / Malwarebytes'],
    solutions: [
      'Nonaktifkan aplikasi startup yang tidak perlu melalui Task Manager > Startup apps.',
      'Matikan overlay yang tidak digunakan (Discord Overlay, Steam Overlay, Xbox Game Bar, GeForce Experience Instant Replay) dan matikan Hardware Acceleration pada browser/Discord.',
      'Aktifkan Windows Game Mode agar OS memprioritaskan sumber daya untuk game yang sedang aktif.',
      'Lakukan pemindaian penuh menggunakan Windows Security atau Malwarebytes jika penggunaan CPU/Disk tinggi saat idle.',
    ],
  },
  {
    id: 'P08',
    name: 'Pengaturan Grafis Terlalu Berat / Over-Allocation VRAM',
    severity: 'Rendah',
    summary: 'Konfigurasi visual game melebihi kemampuan GPU atau kapasitas VRAM yang tersedia.',
    description:
      'Mengaktifkan preset Ultra, Ray Tracing, atau resolusi/render scale terlalu tinggi membuat kebutuhan VRAM melampaui kapasitas fisik GPU. Data tekstur terpaksa meluber ke RAM sistem melalui PCIe sehingga FPS anjlok drastis.',
    tools: ['In-Game Graphics Benchmark', 'GPU-Z'],
    solutions: [
      'Turunkan kualitas Texture Quality satu tingkat agar pemakaian VRAM berada di bawah 85% kapasitas maksimal GPU.',
      'Matikan atau turunkan Ray Tracing, Volumetric Fog, Shadow Quality, dan gunakan Anti-Aliasing ringan (TAA/DLAA dibanding MSAA 8x).',
      'Aktifkan teknologi upscaling seperti NVIDIA DLSS, AMD FSR, atau Intel XeSS pada mode Quality atau Balanced.',
      'Sesuaikan Render Scale ke 100% (jangan di atas 100%) sesuai resolusi native monitor.',
    ],
  },
];

export const RULES = [
  // P01: Thermal Throttling
  { id: 'R01', causeId: 'P01', symptomId: 'G01', cfPakar: 0.95 },
  { id: 'R02', causeId: 'P01', symptomId: 'G02', cfPakar: 0.90 },
  { id: 'R03', causeId: 'P01', symptomId: 'G03', cfPakar: 0.80 },
  { id: 'R04', causeId: 'P01', symptomId: 'G15', cfPakar: 0.65 },

  // P02: Hardware Bottleneck
  { id: 'R05', causeId: 'P02', symptomId: 'G04', cfPakar: 0.92 },
  { id: 'R06', causeId: 'P02', symptomId: 'G05', cfPakar: 0.80 },
  { id: 'R07', causeId: 'P02', symptomId: 'G06', cfPakar: 0.85 },
  { id: 'R08', causeId: 'P02', symptomId: 'G17', cfPakar: 0.40 },

  // P03: RAM / Memory Leak
  { id: 'R09', causeId: 'P03', symptomId: 'G07', cfPakar: 0.95 },
  { id: 'R10', causeId: 'P03', symptomId: 'G08', cfPakar: 0.82 },
  { id: 'R11', causeId: 'P03', symptomId: 'G09', cfPakar: 0.85 },
  { id: 'R12', causeId: 'P03', symptomId: 'G17', cfPakar: 0.55 },

  // P04: Driver GPU Bermasalah
  { id: 'R13', causeId: 'P04', symptomId: 'G10', cfPakar: 0.92 },
  { id: 'R14', causeId: 'P04', symptomId: 'G11', cfPakar: 0.88 },
  { id: 'R15', causeId: 'P04', symptomId: 'G12', cfPakar: 0.85 },
  { id: 'R16', causeId: 'P04', symptomId: 'G08', cfPakar: 0.55 },

  // P05: Storage Lambat / Penuh
  { id: 'R17', causeId: 'P05', symptomId: 'G13', cfPakar: 0.90 },
  { id: 'R18', causeId: 'P05', symptomId: 'G14', cfPakar: 0.92 },
  { id: 'R19', causeId: 'P05', symptomId: 'G08', cfPakar: 0.72 },

  // P06: Power Limit / PSU
  { id: 'R20', causeId: 'P06', symptomId: 'G15', cfPakar: 0.92 },
  { id: 'R21', causeId: 'P06', symptomId: 'G16', cfPakar: 0.95 },
  { id: 'R22', causeId: 'P06', symptomId: 'G06', cfPakar: 0.55 },

  // P07: Background Apps & Malware
  { id: 'R23', causeId: 'P07', symptomId: 'G17', cfPakar: 0.90 },
  { id: 'R24', causeId: 'P07', symptomId: 'G18', cfPakar: 0.92 },
  { id: 'R25', causeId: 'P07', symptomId: 'G04', cfPakar: 0.50 },
  { id: 'R26', causeId: 'P07', symptomId: 'G07', cfPakar: 0.50 },

  // P08: Pengaturan Grafis / VRAM
  { id: 'R27', causeId: 'P08', symptomId: 'G19', cfPakar: 0.95 },
  { id: 'R28', causeId: 'P08', symptomId: 'G20', cfPakar: 0.90 },
  { id: 'R29', causeId: 'P08', symptomId: 'G05', cfPakar: 0.78 },
  { id: 'R30', causeId: 'P08', symptomId: 'G09', cfPakar: 0.65 },
];
