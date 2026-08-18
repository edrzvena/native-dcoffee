# STRUCTURE.md — Peta Proyek `fe-d-coffee`

Dokumen ini menjelaskan **struktur folder, alur data, dan alur interaksi** aplikasi
D. Coffee. Tujuannya: kalau mau nambah fitur atau benerin bug, kamu langsung tahu
file mana yang harus disentuh.

Stack: **Expo SDK 54** (React Native 0.81, React 19) + **expo-router v6** (file-based
routing) + **NativeWind v4** (Tailwind untuk RN) + **Reanimated v4** + **react-native-svg**.
Semua state lokal (React Context) — belum ada backend.

---

## 1. Peta folder (level atas)

```
fe-d-coffee/
├── app/                 # ROUTE saja. Tipis, cuma re-export dari src/features.
├── src/                 # SEMUA kode aplikasi ada di sini.
│   ├── components/      # UI generic, tidak tahu soal domain kopi
│   ├── features/        # Layar & komponen per fitur (home, buy, cart, ...)
│   ├── data/            # Dummy data (calon API client)
│   ├── store/           # Global state (Context providers)
│   ├── hooks/           # Hook lintas-store
│   ├── lib/             # Fungsi murni (pricing, format uang)
│   ├── theme/           # Warna & font
│   └── types/           # Tipe domain
├── assets/images/       # Icon & splash bawaan Expo
├── app.json             # Konfigurasi Expo (scheme, splash, plugins)
├── tailwind.config.js   # Design token → utility class
├── global.css           # Entry Tailwind (dibaca metro)
├── babel.config.js      # preset expo + nativewind
├── metro.config.js      # withNativeWind(config, { input: './global.css' })
└── tsconfig.json        # alias `@/*` → root proyek
```

**Aturan emas:** `app/` isinya cuma routing. Logika layar taruh di `src/features/`.
Kalau ganti navigasi (misal pindah dari tab ke stack), `src/` nggak perlu diubah.

---

## 2. Alur boot aplikasi

```
expo-router/entry  (package.json → "main")
        ↓
app/_layout.tsx                      ← ROOT LAYOUT
        ├─ import '../global.css'    ← wajib, ini yang mengaktifkan Tailwind
        ├─ useFonts(appFonts)        ← Plus Jakarta Sans + Space Grotesk
        │  └─ return null selama font belum siap (native splash masih tampil)
        ├─ <GestureHandlerRootView>
        ├─ <SafeAreaProvider>
        ├─ <CartProvider>            ← state keranjang
        ├─ <OverlayProvider>         ← state sheet/toast/overlay
        │   ├─ <Stack> → screen "(tabs)"
        │   └─ <AppOverlays />       ← semua layer melayang
        ↓
app/(tabs)/_layout.tsx               ← TAB NAVIGATOR
        └─ tabBar={<BottomNav />}    ← tab bar custom (bukan bawaan RN)
            ├─ index   → HomeScreen
            ├─ buy     → BuyScreen
            └─ profile → ProfileScreen
```

Urutan provider penting: `AppOverlays` harus **di dalam** kedua provider dan
**di luar/di atas** `<Stack>` supaya overlay bisa menutupi tab bar.

---

## 3. Routing (`app/`)

| File | Isi | Route |
|---|---|---|
| `app/_layout.tsx` | Root: font, provider, overlay, StatusBar | — |
| `app/(tabs)/_layout.tsx` | Tab navigator + `BottomNav` custom | — |
| `app/(tabs)/index.tsx` | `export default HomeScreen` | `/` |
| `app/(tabs)/buy.tsx` | `export default BuyScreen` | `/buy` |
| `app/(tabs)/profile.tsx` | `export default ProfileScreen` | `/profile` |

- `typedRoutes: true` di `app.json` → path di `router.push()` dicek TypeScript.
- Deep-link antar tab pakai params: Home kirim `router.push({ pathname: '/buy', params: { category } })`,
  `BuyScreen` baca lewat `useLocalSearchParams()`.
- **Nambah tab baru**: buat `app/(tabs)/foo.tsx` (re-export screen), daftarkan
  `<Tabs.Screen name="foo" />`, lalu tambahkan label/icon di `TAB_LABELS` &
  `TAB_ICONS` di `src/components/navigation/bottom-nav.tsx`.

---

## 4. State global (`src/store/`)

Ada **dua** context yang sengaja dipisah: satu untuk *data*, satu untuk *tampilan*.

### `cart-store.tsx` — isi keranjang
```ts
const { items, count, subtotal, earnedPoints, isEmpty,
        addToCart, changeQty, removeItem, clearCart } = useCart();
```
- `items: CartItem[]`, tiap baris punya `key` hasil `cartKey(itemId, options)`.
- Drink sama + opsi sama → **digabung jadi satu baris** (qty ditambah).
- `changeQty` otomatis membuang baris kalau qty jadi ≤ 0.
- `subtotal`/`count` dihitung ulang di `useMemo`, bukan disimpan.
- `earnedPoints = subtotal × POINTS_PER_DOLLAR` (dari `data/profile.ts`).

### `overlay-store.tsx` — layer yang melayang
```ts
const { detailItem, isCartOpen, confirmName, isToastVisible,
        openDetail, closeDetail, openCart, closeCart,
        flashConfirm, showToast } = useOverlay();
```
- `detailItem` non-null → `ProductSheet` terbuka.
- `flashConfirm(name)` → overlay centang tampil 1150ms lalu hilang sendiri.
- `showToast()` → toast "Order placed" tampil 3200ms.
- Timer disimpan di `useRef` dan dibersihkan saat unmount.

**Kenapa dipisah?** Cart adalah data yang nanti bakal sinkron ke server; overlay
murni UI. Ganti cart ke API/Zustand nanti nggak menyentuh overlay sama sekali.

---

## 5. Jembatan aksi: `src/hooks/use-order-actions.ts`

Ini **satu-satunya tempat** yang tahu cara cart dan overlay berkoordinasi.
Layar tidak boleh memanggil dua store sekaligus — panggil hook ini.

| Fungsi | Yang terjadi |
|---|---|
| `openItem(item)` | buka sheet kustomisasi |
| `reorder(itemId)` | ambil item dari MENU → add pakai `DEFAULT_OPTIONS` qty 1 → flash konfirmasi |
| `addCustomized(item, options, qty)` | add ke cart → tutup sheet → flash konfirmasi |
| `checkout()` | kosongkan cart → tutup cart sheet → tampilkan toast |

Nanti kalau ada backend, `checkout()` inilah yang jadi `await api.createOrder(...)`.

---

## 6. Alur interaksi utama (end-to-end)

### A. Beli lewat kustomisasi
```
MenuRow (Home / Buy)  →  openItem(item)
   → overlay.detailItem = item
   → <ProductSheet> muncul (BottomSheet)
        pilih Temp / Size / Milk / Shots  → state lokal `options`
        harga live = unitPrice(item, options) × qty
   → tombol "Add to cart" → addCustomized(item, options, qty)
        → cart.addToCart(...)         (baris digabung kalau key sama)
        → overlay.closeDetail()
        → overlay.flashConfirm(name)  → AddConfirmOverlay 1.15 detik
   → <CartPill> muncul di atas tab bar (karena count > 0)
   → tap pill → openCart() → <CartSheet>
        ubah qty / hapus baris → cart.changeQty / removeItem
   → "Place order" → checkout()
        → clearCart + closeCart + showToast → <OrderToast>
```

### B. Order lagi / favorit (satu tap)
```
RecentDrinkCard | FavoriteRow | HistoryRow  →  reorder(itemId)
   → langsung masuk cart pakai DEFAULT_OPTIONS (Hot · M · Oat · Double)
   → flashConfirm — tanpa buka sheet sama sekali
```

### C. Kategori dari Home ke menu
```
CategoryRail (Home) → router.push('/buy?category=espresso')
   → BuyScreen baca params → state `category` awal
   → getMenuByCategory(category) + filter teks dari SearchField
```

---

## 7. `src/features/` — layar per fitur

Pola tiap fitur: file `*-screen.tsx` atau `*-sheet.tsx` sebagai root, lalu
subfolder `components/` untuk potongan yang cuma dipakai fitur itu.

| Folder | Root | Isi `components/` |
|---|---|---|
| `home/` | `home-screen.tsx` | `home-header`, `promo-carousel`, `category-rail`, `recent-drink-card` |
| `buy/` | `buy-screen.tsx` | `category-chips` |
| `profile/` | `profile-screen.tsx` | `profile-header`, `loyalty-card`, `favorite-row`, `history-row`, `settings-list` |
| `product/` | `product-sheet.tsx` | `option-group` |
| `cart/` | `cart-sheet.tsx` | `cart-pill`, `cart-row` |
| `menu/` | — | `menu-row` (dipakai Home **dan** Buy, punya `variant="detailed"`) |
| `feedback/` | — | `splash-overlay`, `add-confirm-overlay`, `order-toast` |
| — | `app-overlays.tsx` | daftar semua overlay, **urutannya = urutan tumpukan** |

`app-overlays.tsx` urut dari bawah ke atas:
`CartPill → ProductSheet → CartSheet → OrderToast → AddConfirmOverlay → SplashOverlay`.
Mau nambah overlay baru? Daftarkan di sini, jangan di dalam screen.

`ProductSheet` memakai `key={detailItem.id}` supaya form opsi **reset** tiap ganti drink.

---

## 8. `src/components/` — UI generic

Komponen di sini **tidak boleh** tahu soal cart/menu/kopi. Kalau butuh domain,
tempatnya di `features/`.

### `ui/` (semua di-barrel lewat `ui/index.ts`)
| Komponen | Gunanya |
|---|---|
| `AppText` | Ganti `<Text>` bawaan. `weight`: medium/semibold/bold/extrabold, `family`: `sans` \| `numeric`. **Selalu pakai ini**, jangan `<Text>` polos — kalau tidak, font custom tidak kepakai. `numeric` = Space Grotesk, khusus harga/poin/angka. |
| `PressableScale` | Pressable dengan animasi mengecil saat ditekan |
| `BottomSheet` | Sheet modal dasar (dipakai ProductSheet & CartSheet) |
| `PrimaryButton` / `GhostButton` / `IconButton` | Tombol |
| `QtyStepper` | Kontrol − / qty / + |
| `SearchField`, `SectionHeader`, `DrinkThumb` | Potongan umum |
| `Chip`, `SegmentedOption`, `OptionCard`, `OptionRow` | Varian pilihan (`selectable.tsx`) |
| `AnimatedView`, `AnimatedPressable` | Versi Reanimated dari View/Pressable |

### `icons/`
Semua ikon SVG buatan sendiri (bukan icon font). `types.ts` mendefinisikan
`IconProps { size, color, strokeWidth }`. Ada `brand.tsx` (logo/splash),
`ui-icons.tsx` (search, bag, home, user, …), `category-icons.tsx`
(`CATEGORY_ICONS: Record<CategoryId, Component>`).

### `layout/screen.tsx`
`<Screen>` = ScrollView yang sudah menghitung safe-area atas dan menyisakan ruang
bawah sebesar `BOTTOM_NAV_HEIGHT + 44` supaya konten tidak ketutup tab bar +
cart pill. Home & Profile pakai ini; Buy bikin ScrollView sendiri karena chip
kategorinya harus full-bleed (tanpa padding horizontal).

### `navigation/bottom-nav.tsx`
Tab bar custom. Mengekspor `BOTTOM_NAV_HEIGHT = 92` — konstanta ini dipakai
`Screen`, `CartPill`, `OrderToast`, dan `BuyScreen` untuk posisi. **Kalau ubah
tinggi tab bar, cukup ubah angka ini.** Tab tengah (`buy`) dirender khusus:
tombol bulat gradient yang menonjol ke atas.

---

## 9. `src/data/` — dummy data (titik ganti ke API)

| File | Isi |
|---|---|
| `menu.ts` | `MENU: MenuItem[]` + `getMenuItem(id)`, `requireMenuItem(id)` (lempar error kalau tidak ada), `getMenuByCategory(c)`. Ada `Map` index by id. |
| `categories.ts` | 4 kategori + warna chip + `DEFAULT_CATEGORY` |
| `options.ts` | Daftar pilihan Temp/Size/Milk/Shots, `DEFAULT_OPTIONS`, `MAX_QTY = 9` |
| `profile.ts` | `USER`, `LOYALTY`, `POINTS_PER_DOLLAR`, `RECENT_ORDER_IDS`, `RECOMMENDED_IDS`, `FAVORITE_IDS`, `ORDER_HISTORY`, `SETTINGS_ROWS` |
| `banners.ts` | Banner promo + `BANNER_ROTATE_MS` |

Perhatikan: data profil menyimpan **id**, bukan objek drink (`RECENT_ORDER_IDS`,
`reorderItemId`). Jadi harga/nama tidak pernah kembar — sumbernya tetap `MENU`.
Saat bikin backend, ganti isi modul-modul ini jadi pemanggil API dengan tanda
tangan fungsi yang sama; komponen tidak perlu diubah.

---

## 10. `src/lib/` — logika murni (paling gampang dites)

**`pricing.ts`**
- `unitPrice(item, options)` — harga dasar + modifier, minimal 0:
  - Size: `S −0.5`, `M 0`, `L +0.8`
  - Shots: `Single −0.6`, `Double 0`, `Triple +0.8`
  - Milk premium (Oat/Almond): `+0.6`
- `cartKey(itemId, options)` — `"itemId|size|milk|shots|temp"`, penentu penggabungan baris.
- `describeOptions(options)` — `"Medium · Oat milk · Double · Hot"`.
- `cartCount` / `cartSubtotal`.

**`money.ts`** — `formatMoney(n)` → `"$4.20"`. Semua tampilan harga lewat sini.

> Kalau mengubah aturan harga, **hanya** sentuh `pricing.ts`. Jangan lupa: label
> `+$0.60` / `−$0.60` di `data/options.ts` ditulis manual, jadi ikut diperbarui.

---

## 11. Theme & styling

Styling utama pakai **className NativeWind**. Token warna ada di **dua tempat yang
harus sinkron**:

- `tailwind.config.js` → dipakai class (`bg-brand`, `text-muted`, `border-line`, …)
- `src/theme/colors.ts` → dipakai nilai mentah (props SVG, `LinearGradient`, shadow)

**Kalau nambah/ubah warna, ubah di keduanya.**

Palet: `brand #0E4D3C` (+ dark/light/soft/mint), teks `ink / body / muted / faint`,
permukaan `canvas #F7F8F6 / card / line / divider / dot / success`.

Font (`src/theme/fonts.ts`): key di `appFonts` **harus sama persis** dengan
`fontFamily` di `tailwind.config.js`. Nama sengaja diberi prefiks
(`font-sans-bold`, bukan `font-bold`) supaya tidak bentrok dengan utility
*weight* bawaan Tailwind.

Radius kustom: `rounded-sheet` = 28px.

Rantai build styling: `global.css` → `metro.config.js` (`withNativeWind`) →
`babel.config.js` (`jsxImportSource: 'nativewind'`) → `nativewind-env.d.ts`
(supaya `className` dikenali TypeScript). Kalau class tiba-tiba tidak jalan,
cek keempat file itu dan restart Metro dengan cache bersih.

---

## 12. Types (`src/types/`)

- `menu.ts` — `CategoryId`, `RoastLevel`, `MenuItem`, `Category`
- `order.ts` — `Temperature`, `Size`, `Milk`, `Shots`, `DrinkOptions`,
  `CartItem extends DrinkOptions`, `OptionChoice<T>`
- `index.ts` — barrel; selalu impor dari `@/src/types`

`CategoryId` adalah union literal, jadi menambah kategori = ubah type di sini,
tambah entri di `data/categories.ts`, **dan** tambah ikonnya di `CATEGORY_ICONS`
(TypeScript akan langsung protes kalau ada yang kelewat).

---

## 13. Cara umum menambah sesuatu

**Nambah drink** → tambah objek di `src/data/menu.ts` (id unik). Selesai.

**Nambah opsi kustomisasi baru (misal syrup)**
1. `types/order.ts`: tambah type + field di `DrinkOptions`
2. `data/options.ts`: daftar pilihan + isi `DEFAULT_OPTIONS`
3. `lib/pricing.ts`: modifier harga + masukkan ke `cartKey` & `describeOptions`
4. `features/product/product-sheet.tsx`: tambah satu `<OptionGroup>`

**Nambah layar penuh** → bikin `src/features/foo/foo-screen.tsx`, lalu
`app/(tabs)/foo.tsx` (atau `app/foo.tsx` untuk stack di luar tab).

**Nambah overlay** → bikin di `src/features/`, tambah flag di `overlay-store.tsx`,
daftarkan di `app-overlays.tsx` sesuai urutan tumpukan.

**Nambah komponen reusable** → `src/components/ui/`, export dari `ui/index.ts`.

---

## 14. Menjalankan & catatan

```bash
cd C:\Pedro\appProject\d-coffee\fe-d-coffee   # WAJIB dari folder ini
npm run start      # dev server (pilih platform dari menu)
npm run web        # expo start --web
npm run android    # / npm run ios
npm run lint
```

Kalau styling atau route berperilaku aneh: `npx expo start -c` (bersihkan cache Metro).

**Catatan kondisi repo saat ini:** folder template bawaan Expo (`components/`,
`hooks/`, `constants/`, `app/modal.tsx`, `app/(tabs)/explore.tsx`) sudah dihapus
dari disk tapi **belum di-commit** — masih terdaftar `D` di `git status`. Semuanya
sudah digantikan isi `src/`; tinggal commit penghapusannya. `scripts/reset-project.js`
juga sisa template dan boleh dibuang.

**Referensi wajib:** dokumentasi Expo versi terkunci —
<https://docs.expo.dev/versions/v54.0.0/>. API Expo banyak berubah antar versi;
jangan pakai contoh kode dari SDK lama.
