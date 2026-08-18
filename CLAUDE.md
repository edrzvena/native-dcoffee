@AGENTS.md

# fe-d-coffee — catatan kerja

Arsitektur, alur data, dan peta folder ada di **`STRUCTURE.md`**. Baca itu untuk
"file mana yang harus disentuh". File ini isinya **jebakan yang sudah pernah
memakan waktu** — hal-hal yang tidak kelihatan dari membaca kode.

Stack: Expo SDK 54 · RN 0.81.5 · expo-router v6 · NativeWind v4.2.6 · Reanimated v4.

---

## 1. Jebakan utama: `className` NativeWind di komponen non-inti

**NativeWind hanya punya interop `className` bawaan untuk komponen inti React
Native** — `View`, `Text`, `Pressable`, `ScrollView`, `TextInput`, `Image`,
`Switch`, `Touchable*`, `ActivityIndicator`, `StatusBar`, `FlatList`.
(Daftar pastinya: `node_modules/react-native-css-interop/dist/runtime/components.js`)

Komponen lain — terutama apa pun dari `Animated.createAnimatedComponent(...)` —
**tidak** punya interop. `className` di situ akan **hilang diam-diam di native
tapi tetap jalan di web**, karena react-native-web meneruskan `className` ke DOM
tempat CSS aslinya hidup.

Ini pernah membuat `MenuRow`, `FavoriteRow`, `Chip`, `SettingsList`,
`CategoryRail`, header Home, tab bar, dan semua tombol render tanpa style sama
sekali di Android — semuanya berakar di `PressableScale`.

**Aturan:**
- Mendaftarkan `cssInterop(Komponen, { className: 'style' })` lalu meng-export
  komponen aslinya **tidak cukup**. Pendaftaran cuma mengisi lookup map yang
  dibaca JSX wrapper (`runtime/wrap-jsx.js:18`), dan map itu tidak resolve di
  native. **Selalu pakai nilai kembaliannya** — itu wrapper interop-nya sendiri:
  ```ts
  export const AnimatedView = cssInterop(Animated.View, { className: 'style' });
  ```
- `PressableScale` sengaja memakai `Pressable` polos, bukan Reanimated. Jangan
  "optimalkan" balik ke `Animated.createAnimatedComponent(Pressable)` — itu
  persis bug di atas. Konsekuensinya animasi tekan instan, bukan easing.
- ⚠️ **Belum terverifikasi:** apakah `AnimatedView` (dipakai `BottomSheet`,
  `CartPill`, `OrderToast`, splash, add-confirm) benar-benar sudah sembuh. Kalau
  sheet muncul tanpa background putih / sudut membulat, itu bug yang sama —
  ubah `className`-nya jadi prop `style` eksplisit.

## 2. `inlineRem: 16` di `metro.config.js` — jangan dihapus

`withNativeWind()` default-nya `inlineRem = 14`, browser pakai 16. Tanpa
override, **81 dari 213 rule** (semua `p-*`, `gap-*`, `text-xs`, `rounded-2xl`,
`mt-*`, dst.) render 12,5% lebih kecil di native. Arbitrary value px
(`text-[14.5px]`, `w-[150px]`) tidak terpengaruh, jadi spacing saling geser.

**Setiap perubahan `metro.config.js` wajib `npx expo start -c`.** Tanpa clear
cache tidak akan kebaca sama sekali.

## 3. Beda web vs native yang sudah diketahui & sudah ditangani

| Hal | Catatan |
|---|---|
| `includeFontPadding` | Android menambah padding metrik font. Sudah dimatikan global di `AppText` + `SearchField`. |
| `maxFontSizeMultiplier` | Android menerapkan setelan font perangkat, web tidak. Dibatasi 1.2 di `AppText`. |
| Shadow | `shadowColor/Radius/Offset` diabaikan Android. Pakai `boxShadow` (helper `brandShadow()` di `theme/colors.ts`), bukan `elevation`. |
| `items-baseline` | View/Pressable tidak punya baseline di RN — jatuh ke sisi bawah. Hanya aman kalau **semua anaknya `Text`**. |
| `borderRadius` + `ScrollView` | Android tidak clip anak ScrollView. Taruh rounding di `View` pembungkus. |
| `Modal` | Butuh `navigationBarTranslucent` selain `statusBarTranslucent` (app pakai `edgeToEdgeEnabled`). |
| Grid `flex-wrap` + `%` | Yoga hitung `gap` sebelum wrap. `2 × basis + gap ≤ 100%`, kalau tidak kolomnya ambruk di layar sempit. Lihat komentar di `product-sheet.tsx`. |
| `text-[Npx]` | Arbitrary font size **tidak** membawa `line-height` (beda dengan `text-xs` dst.). Web pakai `normal`, native pakai default platform. Pasangkan `leading-*` kalau ritme vertikalnya penting. 45 dari 54 call site masih belum. |

## 4. Sudah diaudit bersih — jangan diulang

Tiga hal ini sering dicurigai tapi **sudah dicek menyeluruh dan bersih**:

1. **`textAlign` di `View`** — nol kejadian. Semua `text-center` ada di `AppText`.
2. **`View` mengandalkan default flexbox browser** — tidak berlaku.
   react-native-web me-reset `View` ke default **React Native**
   (`flexDirection: column`, `alignItems: stretch`, `flexShrink: 0`,
   `minWidth: 0`), jadi defaultnya **sama** di web dan native.
3. **`tabBarLabelStyle` / `tabBarItemStyle` / `tabBarIconStyle`** — **percuma**.
   `app/(tabs)/_layout.tsx` memakai prop `tabBar` custom (`<BottomNav />`), jadi
   react-navigation tidak render tab bar bawaannya dan semua opsi `tabBar*Style`
   diabaikan. Jangan ditambahkan; itu config mati.

Juga bersih: `global.css` (cuma 3 direktif Tailwind, tidak ada CSS web-only),
class CSS-only (`display: grid`, `position: fixed`, `truncate`, `hover:`, unit
`rem`/`vh`/`calc()` di style inline), dan pemuatan font — `app/_layout.tsx`
sudah `return null` sampai `useFonts` selesai.

## 5. Cara debug beda web vs native (hemat waktu)

**Web adalah acuan.** Kalau sesuatu benar di web tapi rusak di native, curigai
**style yang tidak sampai ke komponen** (bagian 1) sebelum menduga flexbox atau
alignment. Empat ronde pernah habis untuk menebak pola CSS; satu screenshot
device menyelesaikannya.

Screenshot web sebagai pembanding:

```bash
npx expo start --web --port 8082          # 8081 biasanya dipakai dev server user
```

Lalu skill `browser-automation`. **Dua jebakan Windows:**
- Jalankan lewat **PowerShell, bukan Bash** — Git Bash me-mangle argumen path
  (`/Users/...` → `C:/Users/...`) dan ESM loader menolaknya.
- Path `--script` harus **tanpa drive letter dan diawali `/`**
  (`/Users/widya/.../shoot.mjs`); runner-nya meneruskan apa adanya dan Node
  me-resolve-nya relatif ke URL runner.
- Set viewport ke **360×800** (ukuran logis Android paling umum) — default-nya
  desktop dan tidak sebanding.

Screenshot device dari user ditaruh di **`screenshot/`**.

## 6. Perintah

```bash
npm run start / android / ios / web
npm run lint
npx tsc --noEmit                          # tidak ada di package.json, jalankan manual
npx expo start -c                         # wajib setelah ubah metro/babel/tailwind config
```
