export const DEFAULT_LOCALE = "id";
export const LOCALE_STORAGE_KEY = "mbg-locale";

export const locales = Object.freeze([
  { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "en", label: "English", flag: "🇬🇧" },
]);

const messages = {
  en: {
    "language.select": "Language",
    "language.label": "Language",
    "nav.home": "Home",
    "nav.howToPlay": "How to play",
    "nav.closeHelp": "Close help",
    "nav.day": "DAY {day}",
    "nav.step": "STEP {step} OF 5",
    "nav.progress": "Adventure progress",
    "nav.stages": "Adventure stages",
    "nav.menu": "Menu",
    "nav.cook": "Cook",
    "nav.pack": "Pack",
    "nav.drive": "Drive",
    "nav.school": "School",
    "help.eyebrow": "YOUR LITTLE FIELD GUIDE",
    "help.title": "You’ve got this, chef.",
    "help.body":
      "Spin a menu, pick its pictured ingredients, and finish each cooking station. Pack the cooked dish and extras in the exact order on your ticket. Spin a school to begin delivery. Then hold W or ↑ to drive, A/D or ←/→ to steer, and Space to boost. On your phone, use the buttons below the game.",
    "footer.tagline": "A little lunch. A lot of good.",
    "footer.note": "Made with care, and one very determined chef.",
    "footer.back": "Back to base",
    "footer.start": "Start an adventure",
    "sound.label": "Sound",
    "sound.settings": "Sound settings",
    "sound.volume": "Volume",
    "sound.volumeValue": "{value}%",
    "sound.volumeMuted": "{value} percent, muted",
    "sound.muted": "Muted",
    "sound.mute": "Mute sound",
    "sound.unmute": "Unmute sound",
    "status.loading": "Loading your adventure…",
    "status.saved": "Progress saved on this device",
    "status.oldSave": "Old save could not be loaded. Start a new adventure.",
    "status.storageUnavailable":
      "Storage unavailable · progress lasts for this visit",
    "status.offlinePreparing": "Preparing offline play…",
    "status.offlineProduction":
      "Offline download available in production build",
    "status.offlineUnavailable": "Offline play unavailable in this browser",
    "status.offlineReady": "Ready to play offline",
    "status.offlinePlaying": "Playing offline",
    "status.offlineFailed":
      "Offline download failed · reconnect and reload to retry",
    "status.storageFull": "Storage full or unavailable · keep this tab open",
    "error.notFound": "Off the route.",
    "error.notFoundBody": "This page could not be found.",
    "error.generic": "A little detour.",
    "error.genericBody": "Something went wrong. Please try again.",
    "error.back": "Back to base",
    "home.aria": "MBG Adventure main menu",
    "home.sign": "THE LUNCH CLUB",
    "home.caption": "A little lunch. A lot of good.",
    "home.eyebrow": "YOUR NEXT SHIFT IS CALLING",
    "home.title": "Little lunches.",
    "home.titleAccent": "Big adventures.",
    "home.description":
      "Cook with care. Pack a little happiness. Drive one hundred warm lunches to school.",
    "home.continue": "Continue · Day {day}",
    "home.start": "Let’s get cooking",
    "home.today": "Today’s mission",
    "home.how": "How it works",
    "home.best": "PERSONAL BEST",
    "home.bestEmpty": "Your story starts here",
    "home.points": "{value} points",
    "home.guideAria": "How to play",
    "home.stage": "STAGE {number}",
    "home.guide1.title": "Cook with care",
    "home.guide1.description":
      "Pick the pictured ingredients. Chop, cook, and plate your dish.",
    "home.guide2.title": "Pack it right",
    "home.guide2.description":
      "Fill your tray in ticket order, then seal the lunch box.",
    "home.guide3.title": "Hit the road",
    "home.guide3.description":
      "Hold W or ↑ to drive. Steer with A/D. Space gives you a boost.",
    "home.guide4.title": "Deliver a smile",
    "home.guide4.description":
      "Reach your school with 100 lunches. Fewer mistakes, a higher score!",
    "mission.eyebrow": "A NEW DAY. A FRESH RECIPE.",
    "mission.title": "What’s for",
    "mission.titleAccent": "lunch?",
    "mission.description":
      "Spin for today’s menu. Find the right ingredients, cook your dish, then follow its packing ticket. A school in Indonesia is waiting!",
    "mission.resumeTitle": "Your lunch is waiting.",
    "mission.day": "Day {day}",
    "mission.resumeButton": "Resume adventure",
    "mission.back": "back to base",
    "mission.finishTitle": "Finish today’s adventure.",
    "mission.finishDescription":
      "Your menu and packing instructions are saved. Complete this delivery or cancel it to spin again from the beginning.",
    "mission.continue": "Continue {phase}",
    "mission.cancel": "Cancel & start over",
    "roulette.menuTitle": "TODAY’S MENU ROULETTE",
    "roulette.schoolTitle": "SCHOOL DELIVERY ROULETTE",
    "roulette.freshAdventure": "A fresh lunch adventure awaits.",
    "roulette.selected": "Selected!",
    "roulette.spinning": "Spinning…",
    "roulette.pickSchool": "Pick a school",
    "roulette.spin": "Spin the roulette",
    "roulette.statusSelected": "Selected: {name}",
    "roulette.statusSpinning": "Finding your next adventure…",
    "roulette.statusIdle": "Your result is saved as soon as the wheel stops.",
    "kitchen.phase": "KITCHEN · MORNING SHIFT",
    "kitchen.eyebrow": "01 / 03 · THE KITCHEN",
    "kitchen.title": "Small kitchen.",
    "kitchen.titleAccent": "Big lunch.",
    "kitchen.accuracy": "RECIPE ACCURACY",
    "kitchen.morning": "MORNING SHIFT",
    "kitchen.mealsTasks": "100 MEALS · {stage}/4 TASKS",
    "kitchen.sceneLabel":
      "Top-down kitchen with four workstations and a moving chef",
    "kitchen.startNotice":
      "Your shift starts here. Walk to the ingredient crate.",
    "kitchen.onWay": "On your way to {station}.",
    "kitchen.ingredientAdded": "{food} added. Keep following the recipe.",
    "kitchen.ingredientWrong":
      "{food} is not in this recipe. Try another ingredient.",
    "kitchen.checked": "Ingredients checked. Time to chop your fresh batch.",
    "kitchen.titles.0": "Check before you chop.",
    "kitchen.titles.1": "A little prep goes far.",
    "kitchen.titles.2": "Let it simmer.",
    "kitchen.titles.3": "Order up, chef.",
    "kitchen.titles.4": "Ready for the road.",
    "kitchen.crateLabel": "Ingredient crate",
    "kitchen.crate": "INGREDIENT CRATE",
    "kitchen.pickIngredients":
      "Pick your recipe ingredients · {selected}/{total}",
    "kitchen.recipe": "Recipe:",
    "kitchen.ingredientsReady": "Ingredients ready · {selected}/{total}",
    "kitchen.move": "Move {direction}",
    "kitchen.controls": "WASD / ARROWS TO WALK · SELECT A STATION TO WORK",
    "kitchen.order": "TODAY’S ORDER · 100 LUNCHES",
    "kitchen.descriptions.0":
      "Inspect the ingredient crate. A safe lunch starts with knowing what goes into it.",
    "kitchen.descriptions.1":
      "The fresh batch needs chopping. Select the prep station and let your chef get to work.",
    "kitchen.descriptions.2":
      "Cook the batch through. The hot line needs a few seconds to finish safely.",
    "kitchen.descriptions.3":
      "Bring the cooked meal to the service pass. Next stop: the packing line.",
    "kitchen.descriptions.4":
      "Four stations, one complete meal. Send the batch over to packing.",
    "kitchen.orderInspect": "Inspect ingredients",
    "kitchen.orderChop": "Chop the batch",
    "kitchen.orderCook": "Cook through",
    "kitchen.orderPlate": "Plate the meals",
    "kitchen.now": "NOW",
    "kitchen.pantryHint":
      "Pick the ingredients on the counter, then confirm your batch there.",
    "kitchen.working": "Working · {value}%",
    "kitchen.walking": "Walking to station…",
    "kitchen.goTo": "Go to {station}",
    "kitchen.startPacking": "Start packing",
    "kitchen.complete": "Task complete. Great work, chef.",
    "kitchen.atCrate":
      "Choose the pictured ingredients listed on your recipe ticket.",
    "kitchen.foot": "GOOD FOOD TAKES A LITTLE CARE.",
    "packing.phase": "PACKING · FOLLOW THE TICKET",
    "packing.eyebrow": "02 / 03 · THE PACKING LINE",
    "packing.title": "Pack a little",
    "packing.titleAccent": "happiness.",
    "packing.portions": "PORTIONS PACKED",
    "packing.tray": "YOUR LUNCH TRAY",
    "packing.next": "Next: {item} · step {step} of {total}",
    "packing.complete": "Complete! Seal your lunch box.",
    "packing.mealLabel": "Packed meal",
    "packing.cooked": "Cooked {menu}",
    "packing.nextPortion": "Next portion",
    "packing.waiting": "Waiting",
    "packing.counter": "THE SERVING COUNTER · TAP TO ADD",
    "packing.ticket": "ORDER TICKET · 100 LUNCHES",
    "packing.ready": "Ready to serve?",
    "packing.description":
      "First the cooked dish, then the extras. Each recipe has its own order. Pack one complete meal kit for the school.",
    "packing.nextStatus": "Check the next item on your ticket.",
    "packing.packed": "{item} packed! {status}",
    "packing.lunchComplete": "Your lunch is complete.",
    "packing.notYet": "Not yet! Add {item} next. Your tray is unchanged.",
    "packing.nextLabel": "NEXT",
    "packing.packedLabel": "PACKED",
    "packing.seal": "Seal the box & choose destination",
    "delivery.phaseRoulette": "DESTINATION ROULETTE",
    "delivery.phaseRun": "DELIVERY · SCHOOL RUN",
    "delivery.eyebrowRoulette": "LUNCH IS READY TO TRAVEL",
    "delivery.title": "Where to,",
    "delivery.titleAccent": "little van?",
    "delivery.descriptionRoulette":
      "Spin to pick a school in Indonesia. Watch the names shuffle, then deliver lunch to the chosen school.",
    "delivery.eyebrowRun": "03 / 03 · THE SCHOOL RUN",
    "delivery.runTitle": "Precious cargo.",
    "delivery.runTitleAccent": "Little van.",
    "delivery.window": "DELIVERY WINDOW",
    "delivery.pause": "Pause",
    "delivery.resume": "Resume",
    "delivery.sceneLabel":
      "Top-down driving game. Avoid traffic while delivering meals to school.",
    "delivery.speed": "SPEED",
    "delivery.toSchool": "TO SCHOOL",
    "delivery.detourEyebrow": "A LITTLE DETOUR",
    "delivery.breatherEyebrow": "TAKE A BREATHER",
    "delivery.tree": "Tree in the road.",
    "delivery.paused": "Shift paused.",
    "delivery.detourDescription":
      "The side street is clear. Take the detour and keep those lunches moving.",
    "delivery.pausedDescription": "Your lunches can wait a moment.",
    "delivery.takeDetour": "Take detour · +5 sec",
    "delivery.backRoad": "Back to the road",
    "delivery.steerLeft": "Steer left",
    "delivery.accelerate": "Accelerate",
    "delivery.brake": "Brake",
    "delivery.steerRight": "Steer right",
    "delivery.boost": "Boost",
    "delivery.controls":
      "WASD / ARROWS · SPACE TO BOOST · HOLD BUTTONS ON TOUCH",
    "delivery.nextStop": "NEXT STOP · 100 LUNCHES ON BOARD",
    "delivery.routeComplete": "ROUTE COMPLETE",
    "delivery.boostReserve": "BOOST RESERVE",
    "delivery.trafficBumps": "TRAFFIC BUMPS",
    "delivery.descriptionRun":
      "One hundred lunches, one school waiting. Steer around traffic and use your boost on the open stretches.",
    "delivery.noticeBlocked": "Route blocked. Choose the detour to continue.",
    "delivery.noticeBump": "Bump! You lost speed. Keep an eye on traffic.",
    "delivery.noticeBoost": "Boost engaged. Keep your lane clear.",
    "delivery.noticeStart": "Hold ↑ or W to start your delivery.",
    "delivery.noticeGood": "Looking good. Keep those meals moving.",
    "delivery.foot": "ARRIVAL HAPPENS AT THE END OF THE ROUTE.",
    "results.phase": "DELIVERY COMPLETE",
    "results.complete": "DAY {day} COMPLETE · {flag} {school}",
    "results.title": "Lunch has",
    "results.titleAccent": "landed.",
    "results.description":
      "{menu}, with every extra in its place. Happy students in {city} are cheering for their chef!",
    "results.score": "TODAY’S SCORE",
    "results.rankHero": "A · LUNCH HERO",
    "results.rankGreat": "B · GREAT DELIVERY",
    "results.rankPractice": "C · KEEP PRACTICING",
    "results.adventure": "YOUR ADVENTURE",
    "results.menu": "Menu",
    "results.destination": "Destination",
    "results.mistakes": "Recipe & packing mistakes",
    "results.bumpCount": "Traffic bumps",
    "results.time": "Delivery time",
    "results.seconds": "{value} seconds",
    "results.arrival": "Arrival",
    "results.late": "A little late, still a happy lunch",
    "results.onTime": "Right on time",
    "results.note": "A NOTE FROM THE SCHOOL",
    "results.thanks": "Thank you, chef!",
    "results.quote":
      "“The whole class says hooray! You cooked our lunch, packed our extras, and brought it all the way to school.”",
    "results.scoring":
      "10,000 points − 200 per recipe or packing mistake − 100 per traffic bump − 20 per full second after 100 seconds.",
    "results.tomorrow": "Spin tomorrow’s menu",
    "results.personalBest": "PERSONAL BEST",
    "stage.webgl":
      "The game needs WebGL to render. Enable graphics acceleration and reload this page.",
    "stage.preparing": "Preparing your little world…",
    "celebration.aria":
      "Children in school uniforms cheering hooray at {school}",
    "celebration.hooray": "Hooray! Lunch is here!",
  },
  id: {
    "language.select": "Bahasa",
    "language.label": "Bahasa",
    "nav.home": "Beranda",
    "nav.howToPlay": "Cara bermain",
    "nav.closeHelp": "Tutup bantuan",
    "nav.day": "HARI {day}",
    "nav.step": "LANGKAH {step} DARI 5",
    "nav.progress": "Progres petualangan",
    "nav.stages": "Tahapan petualangan",
    "nav.menu": "Menu",
    "nav.cook": "Masak",
    "nav.pack": "Kemas",
    "nav.drive": "Antar",
    "nav.school": "Sekolah",
    "help.eyebrow": "PANDUAN KECILMU",
    "help.title": "Kamu pasti bisa, koki.",
    "help.body":
      "Putar menu, pilih bahan bergambar, lalu selesaikan setiap stasiun memasak. Kemas hidangan dan pelengkap sesuai urutan di tiket. Putar sekolah untuk memulai pengantaran. Tahan W atau ↑ untuk melaju, A/D atau ←/→ untuk berbelok, dan Spasi untuk dorongan. Di ponsel, gunakan tombol di bawah permainan.",
    "footer.tagline": "Sedikit makan siang. Banyak kebaikan.",
    "footer.note":
      "Dibuat dengan hati-hati dan seorang koki yang pantang menyerah.",
    "footer.back": "Kembali ke awal",
    "footer.start": "Mulai petualangan",
    "sound.label": "Suara",
    "sound.settings": "Pengaturan suara",
    "sound.volume": "Volume",
    "sound.volumeValue": "{value}%",
    "sound.volumeMuted": "{value} persen, senyap",
    "sound.muted": "Senyap",
    "sound.mute": "Matikan suara",
    "sound.unmute": "Nyalakan suara",
    "status.loading": "Memuat petualanganmu…",
    "status.saved": "Progres tersimpan di perangkat ini",
    "status.oldSave": "Data lama tidak dapat dimuat. Mulai petualangan baru.",
    "status.storageUnavailable":
      "Penyimpanan tidak tersedia · progres hanya bertahan selama kunjungan ini",
    "status.offlinePreparing": "Menyiapkan permainan offline…",
    "status.offlineProduction": "Unduhan offline tersedia di build produksi",
    "status.offlineUnavailable":
      "Permainan offline tidak tersedia di browser ini",
    "status.offlineReady": "Siap dimainkan offline",
    "status.offlinePlaying": "Sedang dimainkan offline",
    "status.offlineFailed":
      "Unduhan offline gagal · sambungkan kembali lalu muat ulang",
    "status.storageFull":
      "Penyimpanan penuh atau tidak tersedia · biarkan tab ini tetap terbuka",
    "error.notFound": "Jalurnya tidak ada.",
    "error.notFoundBody": "Halaman ini tidak ditemukan.",
    "error.generic": "Sedikit memutar arah.",
    "error.genericBody": "Terjadi kesalahan. Silakan coba lagi.",
    "error.back": "Kembali ke awal",
    "home.aria": "Menu utama MBG Adventure",
    "home.sign": "KLUB MAKAN SIANG",
    "home.caption": "Sedikit makan siang. Banyak kebaikan.",
    "home.eyebrow": "GILIRAN KERJAMU SUDAH MENUNGGU",
    "home.title": "Makan siang kecil.",
    "home.titleAccent": "Petualangan besar.",
    "home.description":
      "Masak dengan hati. Kemas kebahagiaan. Antar seratus makan siang hangat ke sekolah.",
    "home.continue": "Lanjutkan · Hari {day}",
    "home.start": "Ayo mulai memasak",
    "home.today": "Misi hari ini",
    "home.how": "Cara bermain",
    "home.best": "SKOR TERBAIK",
    "home.bestEmpty": "Ceritamu dimulai di sini",
    "home.points": "{value} poin",
    "home.guideAria": "Cara bermain",
    "home.stage": "TAHAP {number}",
    "home.guide1.title": "Masak dengan hati",
    "home.guide1.description":
      "Pilih bahan bergambar. Potong, masak, lalu sajikan hidanganmu.",
    "home.guide2.title": "Kemas dengan tepat",
    "home.guide2.description":
      "Isi nampan sesuai urutan tiket, lalu tutup kotak makan.",
    "home.guide3.title": "Ayo melaju",
    "home.guide3.description":
      "Tahan W atau ↑ untuk melaju. Belok dengan A/D. Spasi memberi dorongan.",
    "home.guide4.title": "Antarkan senyuman",
    "home.guide4.description":
      "Sampai ke sekolah dengan 100 makan siang. Makin sedikit salah, makin tinggi skor!",
    "mission.eyebrow": "HARI BARU. RESEP SEGAR.",
    "mission.title": "Makan siang",
    "mission.titleAccent": "apa hari ini?",
    "mission.description":
      "Putar menu hari ini. Temukan bahan yang tepat, masak hidanganmu, lalu ikuti tiket pengemasannya. Ada sekolah di Indonesia yang menunggu!",
    "mission.resumeTitle": "Makan siangmu menunggu.",
    "mission.day": "Hari {day}",
    "mission.resumeButton": "Lanjutkan petualangan",
    "mission.back": "kembali ke awal",
    "mission.finishTitle": "Selesaikan petualangan hari ini.",
    "mission.finishDescription":
      "Menu dan petunjuk pengemasanmu tersimpan. Selesaikan pengantaran ini atau batalkan untuk memutar dari awal.",
    "mission.continue": "Lanjutkan {phase}",
    "mission.cancel": "Batalkan & mulai ulang",
    "roulette.menuTitle": "RODA MENU HARI INI",
    "roulette.schoolTitle": "RODA PENGANTARAN SEKOLAH",
    "roulette.freshAdventure": "Petualangan makan siang baru menanti.",
    "roulette.selected": "Terpilih!",
    "roulette.spinning": "Memutar…",
    "roulette.pickSchool": "Pilih sekolah",
    "roulette.spin": "Putar roda",
    "roulette.statusSelected": "Terpilih: {name}",
    "roulette.statusSpinning": "Mencari petualangan berikutnya…",
    "roulette.statusIdle": "Hasilmu tersimpan saat roda berhenti.",
    "kitchen.phase": "DAPUR · GILIRAN PAGI",
    "kitchen.eyebrow": "01 / 03 · DAPUR",
    "kitchen.title": "Dapur kecil.",
    "kitchen.titleAccent": "Makan siang besar.",
    "kitchen.accuracy": "KETEPATAN RESEP",
    "kitchen.morning": "GILIRAN PAGI",
    "kitchen.mealsTasks": "100 MAKANAN · {stage}/4 TUGAS",
    "kitchen.sceneLabel":
      "Dapur tampak atas dengan empat stasiun kerja dan koki yang bergerak",
    "kitchen.startNotice":
      "Giliranmu dimulai di sini. Berjalanlah ke peti bahan.",
    "kitchen.onWay": "Menuju {station}.",
    "kitchen.ingredientAdded": "{food} ditambahkan. Ikuti terus resepnya.",
    "kitchen.ingredientWrong":
      "{food} bukan bagian dari resep ini. Coba bahan lain.",
    "kitchen.checked":
      "Bahan sudah diperiksa. Saatnya memotong masakan segarmu.",
    "kitchen.titles.0": "Periksa sebelum memotong.",
    "kitchen.titles.1": "Persiapan kecil berdampak besar.",
    "kitchen.titles.2": "Biarkan mendidih.",
    "kitchen.titles.3": "Pesanan siap, koki.",
    "kitchen.titles.4": "Siap berangkat.",
    "kitchen.crateLabel": "Peti bahan",
    "kitchen.crate": "PETI BAHAN",
    "kitchen.pickIngredients": "Pilih bahan resep · {selected}/{total}",
    "kitchen.recipe": "Resep:",
    "kitchen.ingredientsReady": "Bahan siap · {selected}/{total}",
    "kitchen.move": "Gerak {direction}",
    "kitchen.controls":
      "WASD / PANAH UNTUK BERJALAN · PILIH STASIUN UNTUK BEKERJA",
    "kitchen.order": "PESANAN HARI INI · 100 MAKANAN",
    "kitchen.descriptions.0":
      "Periksa peti bahan. Makan siang yang aman dimulai dari mengetahui isinya.",
    "kitchen.descriptions.1":
      "Bahan segar perlu dipotong. Pilih stasiun persiapan dan biarkan kokimu bekerja.",
    "kitchen.descriptions.2":
      "Masak sampai matang. Jalur panas perlu beberapa detik agar selesai dengan aman.",
    "kitchen.descriptions.3":
      "Bawa masakan matang ke meja penyajian. Selanjutnya: jalur pengemasan.",
    "kitchen.descriptions.4":
      "Empat stasiun, satu makanan lengkap. Kirimkan ke pengemasan.",
    "kitchen.orderInspect": "Periksa bahan",
    "kitchen.orderChop": "Potong bahan",
    "kitchen.orderCook": "Masak sampai matang",
    "kitchen.orderPlate": "Sajikan makanan",
    "kitchen.now": "SEKARANG",
    "kitchen.pantryHint":
      "Pilih bahan di meja, lalu konfirmasi adonanmu di sana.",
    "kitchen.working": "Bekerja · {value}%",
    "kitchen.walking": "Berjalan ke stasiun…",
    "kitchen.goTo": "Ke {station}",
    "kitchen.startPacking": "Mulai mengemas",
    "kitchen.complete": "Tugas selesai. Kerja bagus, koki.",
    "kitchen.atCrate": "Pilih bahan bergambar yang tercantum di tiket resep.",
    "kitchen.foot": "MAKANAN ENAK BUTUH SEDIKIT PERHATIAN.",
    "packing.phase": "PENGEMASAN · IKUTI TIKET",
    "packing.eyebrow": "02 / 03 · JALUR PENGEMASAN",
    "packing.title": "Kemas sedikit",
    "packing.titleAccent": "kebahagiaan.",
    "packing.portions": "PORSI TERKEMAS",
    "packing.tray": "NAMPAN MAKAN SIANGMU",
    "packing.next": "Berikutnya: {item} · langkah {step} dari {total}",
    "packing.complete": "Selesai! Tutup kotak makanmu.",
    "packing.mealLabel": "Makanan yang dikemas",
    "packing.cooked": "{menu} matang",
    "packing.nextPortion": "Porsi berikutnya",
    "packing.waiting": "Menunggu",
    "packing.counter": "MEJA PENYAJIAN · KETUK UNTUK MENAMBAHKAN",
    "packing.ticket": "TIKET PESANAN · 100 MAKANAN",
    "packing.ready": "Siap disajikan?",
    "packing.description":
      "Pertama masakan matang, lalu pelengkapnya. Setiap resep punya urutan sendiri. Kemas satu paket makanan lengkap untuk sekolah.",
    "packing.nextStatus": "Periksa item berikutnya di tiketmu.",
    "packing.packed": "{item} sudah dikemas! {status}",
    "packing.lunchComplete": "Makan siangmu sudah lengkap.",
    "packing.notYet":
      "Belum! Tambahkan {item} berikutnya. Isi nampanmu tidak berubah.",
    "packing.nextLabel": "BERIKUTNYA",
    "packing.packedLabel": "TERKEMAS",
    "packing.seal": "Tutup kotak & pilih tujuan",
    "delivery.phaseRoulette": "RODA TUJUAN",
    "delivery.phaseRun": "PENGANTARAN · PERJALANAN SEKOLAH",
    "delivery.eyebrowRoulette": "MAKANAN SIAP DIANTAR",
    "delivery.title": "Ke mana,",
    "delivery.titleAccent": "van kecil?",
    "delivery.descriptionRoulette":
      "Putar untuk memilih sekolah di Indonesia. Lihat namanya berputar, lalu antarkan makanan ke sekolah pilihanmu.",
    "delivery.eyebrowRun": "03 / 03 · PERJALANAN SEKOLAH",
    "delivery.runTitle": "Muatan berharga.",
    "delivery.runTitleAccent": "Van kecil.",
    "delivery.window": "WAKTU PENGANTARAN",
    "delivery.pause": "Jeda",
    "delivery.resume": "Lanjut",
    "delivery.sceneLabel":
      "Permainan mengemudi tampak atas. Hindari lalu lintas saat mengantar makanan ke sekolah.",
    "delivery.speed": "KECEPATAN",
    "delivery.toSchool": "KE SEKOLAH",
    "delivery.detourEyebrow": "SEDIKIT MEMUTAR ARAH",
    "delivery.breatherEyebrow": "TARIK NAPAS",
    "delivery.tree": "Ada pohon di jalan.",
    "delivery.paused": "Giliran dijeda.",
    "delivery.detourDescription":
      "Jalan samping aman. Ambil jalan memutar dan terus antarkan makanan itu.",
    "delivery.pausedDescription": "Makan siangmu bisa menunggu sebentar.",
    "delivery.takeDetour": "Ambil jalan memutar · +5 dtk",
    "delivery.backRoad": "Kembali ke jalan",
    "delivery.steerLeft": "Belok kiri",
    "delivery.accelerate": "Percepat",
    "delivery.brake": "Rem",
    "delivery.steerRight": "Belok kanan",
    "delivery.boost": "Dorongan",
    "delivery.controls":
      "WASD / PANAH · SPASI UNTUK DORONGAN · TAHAN TOMBOL DI LAYAR SENTUH",
    "delivery.nextStop": "TUJUAN BERIKUTNYA · 100 MAKANAN DI DALAM",
    "delivery.routeComplete": "RUTE SELESAI",
    "delivery.boostReserve": "CADANGAN DORONGAN",
    "delivery.trafficBumps": "BENTURAN LALU LINTAS",
    "delivery.descriptionRun":
      "Seratus makan siang, satu sekolah menunggu. Hindari lalu lintas dan gunakan dorongan di jalan yang lengang.",
    "delivery.noticeBlocked":
      "Jalan tertutup. Pilih jalan memutar untuk melanjutkan.",
    "delivery.noticeBump":
      "Bruk! Kecepatanmu berkurang. Perhatikan lalu lintas.",
    "delivery.noticeBoost": "Dorongan aktif. Tetap di jalurmu.",
    "delivery.noticeStart": "Tahan ↑ atau W untuk memulai pengantaran.",
    "delivery.noticeGood": "Bagus. Terus antarkan makanan itu.",
    "delivery.foot": "KAMU TIBA DI UJUNG RUTE.",
    "results.phase": "PENGANTARAN SELESAI",
    "results.complete": "HARI {day} SELESAI · {flag} {school}",
    "results.title": "Makan siang sudah",
    "results.titleAccent": "tiba.",
    "results.description":
      "{menu}, dengan semua pelengkap di tempatnya. Para siswa di {city} bersorak untuk kokinya!",
    "results.score": "SKOR HARI INI",
    "results.rankHero": "A · PAHLAWAN MAKAN SIANG",
    "results.rankGreat": "B · PENGANTARAN HEBAT",
    "results.rankPractice": "C · TERUS BERLATIH",
    "results.adventure": "PETUALANGANMU",
    "results.menu": "Menu",
    "results.destination": "Tujuan",
    "results.mistakes": "Kesalahan resep & pengemasan",
    "results.bumpCount": "Benturan lalu lintas",
    "results.time": "Waktu pengantaran",
    "results.seconds": "{value} detik",
    "results.arrival": "Kedatangan",
    "results.late": "Sedikit terlambat, makan siang tetap bahagia",
    "results.onTime": "Tepat waktu",
    "results.note": "CATATAN DARI SEKOLAH",
    "results.thanks": "Terima kasih, koki!",
    "results.quote":
      "“Seluruh kelas bersorak! Kamu memasak makan siang kami, mengemas pelengkapnya, dan membawanya sampai ke sekolah.”",
    "results.scoring":
      "10.000 poin − 200 untuk setiap kesalahan resep atau pengemasan − 100 untuk setiap benturan lalu lintas − 20 untuk setiap detik penuh setelah 100 detik.",
    "results.tomorrow": "Putar menu besok",
    "results.personalBest": "SKOR TERBAIK",
    "stage.webgl":
      "Permainan ini membutuhkan WebGL. Aktifkan akselerasi grafis lalu muat ulang halaman.",
    "stage.preparing": "Menyiapkan duniamu…",
    "celebration.aria":
      "Anak-anak berseragam sekolah bersorak hore di {school}",
    "celebration.hooray": "Hore! Makan siang sudah tiba!",
  },
};

const foodLabels = {
  en: {
    rice: "Rice",
    chicken: "Chicken",
    egg: "Eggs",
    onion: "Onion",
    tomato: "Tomato",
    vegetable: "Vegetables",
    fruit: "Fruit",
    milk: "Milk",
  },
  id: {
    rice: "Nasi",
    chicken: "Ayam",
    egg: "Telur",
    onion: "Bawang",
    tomato: "Tomat",
    vegetable: "Sayuran",
    fruit: "Buah",
    milk: "Susu",
  },
};

const menuLabels = {
  en: {
    chicken: "Chicken & rice",
    eggs: "Garden omelette",
    garden: "Vegetable rice",
  },
  id: { chicken: "Nasi & ayam", eggs: "Omelet kebun", garden: "Nasi sayur" },
};

const stationLabels = {
  en: { crate: "Inspect", prep: "Chop", stove: "Cook", pass: "Plate" },
  id: { crate: "Periksa", prep: "Potong", stove: "Masak", pass: "Sajikan" },
};

export function isLocale(value) {
  return locales.some(({ code }) => code === value);
}

export function interpolate(message, values = {}) {
  return message.replace(/\{(\w+)\}/g, (_, key) =>
    String(values[key] ?? `{${key}}`),
  );
}

export function translate(locale, key, values) {
  const message = messages[locale]?.[key] ?? messages.en[key] ?? key;
  return interpolate(message, values);
}

export function labelFor(collection, locale, id, fallback) {
  return collection[locale]?.[id] ?? collection.en[id] ?? fallback ?? id;
}

export const foodLabel = (locale, id, fallback) =>
  labelFor(foodLabels, locale, id, fallback);
export const menuLabel = (locale, id, fallback) =>
  labelFor(menuLabels, locale, id, fallback);
export const stationLabel = (locale, id, fallback) =>
  labelFor(stationLabels, locale, id, fallback);

export function formatNumber(locale, value) {
  return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US").format(
    value,
  );
}
