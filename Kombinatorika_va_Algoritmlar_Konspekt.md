# Kombinatorika va Algoritmlar (Diskret Matematika) — To'liq Konspekt

**O'qituvchi:** Axmedov Dilshod Mashrabovich (Tashkent International University, 2026)  
**Qamrov:** 1–11-Ma'ruzalar va Amaliyot mashg'ulotlari bo'yicha tizimli o'quv qo'llanma

---

## Mundarija

1. [1-Mavzu: To'plamlar va ular ustida amallar](#1-mavzu-toplamlar-va-ular-ustida-amallar)
2. [2-Ma'ruza: Kombinatorika haqida umumiy tushuncha](#2-maruza-kombinatorika-haqida-umumiy-tushuncha)
3. [3-Ma'ruza: Kombinatorika elementlari (Takrorlanmas)](#3-maruza-kombinatorika-elementlari-takrorlanmas)
4. [4-Ma'ruza: Takroriy kombinatsiyalar](#4-maruza-takroriy-kombinatsiyalar)
5. [5-Ma'ruza: Paskal uchburchagi, Nyuton binomi va Fibonachchi](#5-maruza-paskal-uchburchagi-nyuton-binomi-va-fibonachchi)
6. [6-Ma'ruza: Kombinatorik algoritmlar (Backtracking va DFS)](#6-maruza-kombinatorik-algoritmlar-backtracking-va-dfs)
7. [7-Ma'ruza: Hosil qiluvchi funksiyalar va ularning tatbiqi](#7-maruza-hosil-qiluvchi-funksiyalar-va-ularning-tatbiqi)
8. [8-Ma'ruza: Graflar nazariyasiga kirish](#8-maruza-graflar-nazariyasiga-kirish)
9. [9-Ma'ruza: Graflar uchun ma'lumotlar tuzilmalari](#9-maruza-graflar-uchun-malumotlar-tuzilmalari)
10. [10-Ma'ruza: Graflar ustida amallar. Eyler, Gamilton va Planar graflar](#10-maruza-graflar-ustida-amallar-eyler-gamilton-va-planar-graflar)
11. [11-Ma'ruza: Daraxtlar, xossalari va Ostov daraxti (MST)](#11-maruza-daraxtlar-xossalari-va-ostov-daraxti-mst)

---

## 1-Mavzu: To'plamlar va ular ustida amallar

### Asosiy tushunchalar
- **To'plam** — ma'lum bir umumiy belgisiga ko'ra birlashtirilgan obyektlar (elementlar) yig'indisi.
  - Nomi katta lotin harflari bilan belgilanadi: $A, B, C, \dots$
  - Elementlari jingalak qavs ichida yoziladi: $A = \{1, 2, 3, 4\}$.
  - Element tegishliligi: $x \in A$ (tegishli), $x \notin A$ (tegishli emas).
  - **Bo'sh to'plam:** $\emptyset$ — birorta ham elementi bo'lmagan to'plam.

### To'plamlar ustida asosiy amallar

| Amal nomi | Belgisi | Matematik ta'rifi | Misol ($A=\{1,2,3\}, B=\{3,4,5\}$) |
| :--- | :---: | :--- | :--- |
| **Birlashma** | $A \cup B$ | $\{x \mid x \in A \text{ yoki } x \in B\}$ | $\{1, 2, 3, 4, 5\}$ |
| **Kesishma** | $A \cap B$ | $\{x \mid x \in A \text{ va } x \in B\}$ | $\{3\}$ |
| **Ayirma** | $A \setminus B$ | $\{x \mid x \in A \text{ va } x \notin B\}$ | $\{1, 2\}$ |
| **Simmetrik ayirma** | $A \triangle B$ | $(A \setminus B) \cup (B \setminus A)$ | $\{1, 2, 4, 5\}$ |

### Algebraik xossalar
1. **Kommutativlik:** $A \cup B = B \cup A$, $A \cap B = B \cap A$
2. **Assotsiativlik:** $(A \cup B) \cup C = A \cup (B \cup C)$, $(A \cap B) \cap C = A \cap (B \cap C)$
3. **Distributivlik:**
   - $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$
   - $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$
4. **Idempotentlik va $\emptyset$:** $A \cup A = A$, $A \cap A = A$, $A \cup \emptyset = A$, $A \cap \emptyset = \emptyset$

### IT tatbiqlari
- **Ma'lumotlar bazasi (SQL) va Filtrlar:** Kesishma ($\cap$) dasturlashda `AND` operatoriga to'g'ri keladi (masalan, onlayn do'konda "Samsung" $\cap$ "3 mln so'mdan arzon").
- **Venn diagrammasi (Qo'shish-chiqarish prinsipi):** $|A \cup B| = |A| + |B| - |A \cap B|$.
- **Python'da:** `A = {"Gamburger", "Hot-dog"}`, birlashma `A | B`, kesishma `A & B`, ayirma `A - B`, simmetrik ayirma `A ^ B`.

---

## 2-Ma'ruza: Kombinatorika haqida umumiy tushuncha

**Kombinatorika** — obyektlarni ma'lum qoidalar asosida tanlash, birlashtirish va joylashtirish usullari sonini sanamasdan hisoblovchi matematika bo'limi.

### Ikkita oltin qoida
1. **Qo'shish qonuni ("YOKI" bog'lovchisi):**  
   Agar $A$ obyektni $m$ xil, $B$ obyektni $n$ xil usulda tanlash mumkin bo'lsa (bir vaqtda tanlanmasa), "$A$ **yoki** $B$" ni tanlash usullari soni:
   $$m + n$$
2. **Ko'paytirish qonuni ("VA" bog'lovchisi):**  
   Agar $A$ obyektni $m$ xil, undan keyin $B$ obyektni $n$ xil usulda tanlash mumkin bo'lsa, "$A$ **va** $B$" juftligini tanlash usullari soni:
   $$m \cdot n$$

### Dekart ko'paytma ($A \times B$)
$A$ va $B$ to'plamlarning barcha tartiblangan juftliklari to'plami:
$$A \times B = \{(a, b) \mid a \in A, b \in B\}$$
Elementlar soni:
$$|A \times B| = |A| \cdot |B|, \qquad |A^k| = |A|^k$$

### IT tatbiqlari
- **SQL `JOIN`:** Foydalanuvchilar $\times$ Huquqlar.
- **QA Testing:** Qurilmalar $\times$ Brauzerlar (test stsenariylar soni).
- **Kiberxavfsizlik (2FA / Brute-force):** 4 xonali raqamli parol $10^4 = 10\,000$ ta; birinchi raqami $0$ bo'lmasa $9 \cdot 10^3 = 9\,000$ ta.

---

## 3-Ma'ruza: Kombinatorika elementlari (Takrorlanmas)

**Faktorial ($n!$):** $1$ dan $n$ gacha bo'lgan natural sonlar ko'paytmasi:
$$n! = 1 \cdot 2 \cdot 3 \cdots n, \qquad 0! = 1$$
Dasturlashda $O(n!)$ murakkablik juda tez o'sadi ($n=15$ da $1.3 \times 10^{12}$ dan oshadi).

### Uchta asosiy formula (elementlar takrorlanmaydi!)

1. **O'rin almashtirish (Permutatsiya — $P_n$):**  
   Barcha $n$ ta element qatnashadi, faqat o'rni almashadi (**tartib muhim**):
   $$P_n = n!$$
2. **O'rinlashtirish (Arrangement — $A_n^k$):**  
   $n$ ta elementdan $k$ tasi tanlanadi va **tartib muhim** (masalan, 1–3-o'rinlar, lavozimlar, takrorlanmas PIN-kod):
   $$A_n^k = \frac{n!}{(n - k)!} = n(n-1)\cdots(n-k+1)$$
3. **Guruhlash (Kombinatsiya — $C_n^k$):**  
   $n$ ta elementdan $k$ tasi tanlanadi va **tartib muhim emas** (masalan, teng huquqli jamoa, testdan savol tanlash):
   $$C_n^k = \frac{A_n^k}{k!} = \frac{n!}{k!(n - k)!}$$

> **Tekshirish savoli:** *"Tanlanganlarning o'rni almashsa, ma'no o'zgaradimi?"*  
> Ha $\implies A_n^k$; Yo'q $\implies C_n^k$.

---

## 4-Ma'ruza: Takroriy kombinatsiyalar

Real IT tizimlarida (parollar, paketlar, litsenziya taqsimoti) elementlar takrorlanishi mumkin.

1. **Takroriy o'rinlashtirish ($\bar{A}_n^k$):**  
   $n$ xil elementdan $k$ tasini takrorlash bilan tartibli tanlash:
   $$\bar{A}_n^k = n^k$$
   *Misol:* Hex-kod (16 belgi) dan 3 xonali parol: $16^3 = 4\,096$.

2. **Takroriy o'rin almashtirish ($\bar{P}_n(n_1, n_2, \dots, n_m)$):**  
   Jami $n$ ta element bo'lib, ulardan $n_1$ tasi bir xil, $n_2$ tasi bir xil, ..., $n_m$ tasi bir xil ($n_1 + \dots + n_m = n$):
   $$\bar{P}_n(n_1, n_2, \dots, n_m) = \frac{n!}{n_1! \cdot n_2! \cdots n_m!}$$
   *Misol:* `SUCCESS` (7 harf: S-3, C-2, U-1, E-1) anagrammalari: $\frac{7!}{3!2!1!1!} = 420$.

3. **Takroriy guruhlash ($\bar{C}_n^k$) — "Shar va to'siqlar" (Stars and Bars):**  
   $n$ xil turdan $k$ ta elementni tartibsiz, takrorlashga ruxsat berib tanlash (yoki $k$ ta bir xil resursni $n$ ta qutiga taqsimlash):
   $$\bar{C}_n^k = C_{n+k-1}^k = C_{n+k-1}^{n-1} = \frac{(n + k - 1)!}{k! \cdot (n - 1)!}$$
   *Misol:* 5 ta bir xil litsenziyani 3 ta server turiga taqsimlash: $C_{3+5-1}^5 = C_7^5 = 21$.

### Qiyosiy jadval (Cheat Sheet)

| Jarayon | Takrorlanmas (3-Ma'ruza) | Takroriy (4-Ma'ruza) |
| :--- | :---: | :---: |
| Qism tanlanadi, **tartib muhim** | $A_n^k = \frac{n!}{(n-k)!}$ | $\bar{A}_n^k = n^k$ |
| Barchasi qatnashadi, **tartib muhim** | $P_n = n!$ | $\bar{P}_n = \frac{n!}{n_1! n_2! \cdots}$ |
| Qism tanlanadi, **tartib muhim emas** | $C_n^k = \frac{n!}{k!(n-k)!}$ | $\bar{C}_n^k = C_{n+k-1}^k$ |

---

## 5-Ma'ruza: Paskal uchburchagi, Nyuton binomi va Fibonachchi

### Paskal uchburchagi
Har bir son o'zining tepasidagi ikkita son yig'indisiga teng. Bu faktorialsiz $C_n^k$ ni hisoblash imkonini beradi (Faktorial Overflow'dan saqlaydi):
$$C_n^k = C_{n-1}^{k-1} + C_{n-1}^k$$

### Binomial koeffitsiyentlarning 3 ta asosiy xossasi
1. **Simmetriya:** $C_n^k = C_n^{n-k}$
2. **Qator yig'indisi:** $\sum_{k=0}^n C_n^k = 2^n$
3. **Paskal qoidasi:** $C_n^k = C_{n-1}^{k-1} + C_{n-1}^k$

### Nyuton binomi
$$(a + b)^n = \sum_{k=0}^n C_n^k a^{n-k} b^k = C_n^0 a^n + C_n^1 a^{n-1}b + \dots + C_n^n b^n$$
- Yoyilmada jami $n + 1$ ta had bo'ladi.
- **IT tatbiqi:** 6 ta moduldan 4 tasi to'g'ri ($T$) va 2 tasi xato ($X$) ishlash stsenariylari soni $(T+X)^6$ dagi $T^4 X^2$ koeffitsiyenti: $C_6^4 = 15$.
- **Grid yo'llari:** $(0,0)$ dan $(m,n)$ ga faqat o'ngga va tepaga yurib borish yo'llari soni $C_{m+n}^m$.

### Fibonachchi sonlari
Paskal uchburchagining diagonallari bo'ylab sonlarni qo'shganda hosil bo'ladi ($1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \dots$):
$$F_n = F_{n-1} + F_{n-2}$$
*(Masalan, zinapoyaga 1 yoki 2 qadamdan chiqish usullari soni).*

---

## 6-Ma'ruza: Kombinatorik algoritmlar (Backtracking va DFS)

Formulalar faqat variantlar **sonini** ("qancha?") beradi. Barcha variantlarning **o'zini** generatsiya qilish uchun **DFS** va **Backtracking** (orqaga qaytish) algoritmlari ishlatiladi.

### Backtracking sxemasi
1. Shart bajarilsa (`len(path) == k`) — natijani saqla/chop et va `return`.
2. Siklda navbatdagi elementni `path` ga qo'sh.
3. Rekursiv chaqiruvni amalga oshir.
4. `path.pop()` qilib holatni orqaga qaytar (tozala).

### 4 xil algoritmning asosiy farqi
- **O'rinlashtirish ($A_n^k$ vs $\bar{A}_n^k$):** `used` massivi orqali nazorat qilinadi ($A_n^k$ da `used[i]` tekshiriladi, $\bar{A}_n^k$ da esa tekshirilmaydi).
- **Takroriy o'rin almashtirish ($\bar{P}_n$):** `Counter` (chastota xaritasi) ishlatiladi; harf soni $> 0$ bo'lsa olinadi (`counter[c] -= 1`), qaytganda tiklanadi (`counter[c] += 1`).
- **Guruhlash ($C_n^k$ vs $\bar{C}_n^k$):** Tartib muhim bo'lmagani uchun `start` indeksi uzatiladi:
  - Takrorlanmas ($C_n^k$): `next_start = i + 1`
  - Takroriy ($\bar{C}_n^k$): `next_start = i`

### Murakkablik (Big-O)
- $P_n, \bar{P}_n$: Vaqt $O(n!)$, Xotira $O(n)$
- $A_n^k, \bar{A}_n^k$: Vaqt $O\left(\frac{n!}{(n-k)!}\right)$ yoki $O(n^k)$, Xotira $O(k)$
- $C_n^k, \bar{C}_n^k$: Vaqt $O(C_n^k)$, Xotira $O(k)$

---

## 7-Ma'ruza: Hosil qiluvchi funksiyalar va ularning tatbiqi

**Hosil qiluvchi funksiya (Generating Function)** — $a_0, a_1, a_2, \dots$ ketma-ketlikni bitta cheksiz darajali qator (ko'phad) ko'rinishida kodlash usuli ($x$ — shunchaki indeks ilgichi):
$$G(x) = \sum_{n=0}^{\infty} a_n x^n = a_0 + a_1 x + a_2 x^2 + \dots$$

### Asosiy hosil qiluvchi funksiyalar
- Doimiy $1, 1, 1, \dots$ ketma-ketlik: $\displaystyle \frac{1}{1 - x} = 1 + x + x^2 + x^3 + \dots$
- Binomial koeffitsiyentlar: $(1 + x)^n = \sum_{k=0}^n C_n^k x^k$
- **Zarlar muammosi:** 3 ta zarda yig'indi $10$ chiqishi usullari soni — $(x + x^2 + \dots + x^6)^3$ yoyilmasidagi $x^{10}$ koeffitsiyenti ($27$).
- **Coin Change (1, 2, 5 tangalar):** $G(x) = \frac{1}{(1-x)(1-x^2)(1-x^5)}$ dagi $x^{100}$ koeffitsiyenti.

### Fibonachchi va Binet formulasi ($O(1)$)
Fibonachchi hosil qiluvchi funksiyasi:
$$F(x) = \frac{x}{1 - x - x^2}$$
Uni Makloren qatoriga yoyib, siklsiz **$O(1)$** vaqtda hisoblovchi **Binet formulasi** olinadi:
$$F_n = \frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^n - \left(\frac{1-\sqrt{5}}{2}\right)^n\right]$$
*(Python'da `sympy` kutubxonasi: `symbols`, `expand()`, `.coeff(x**k)` orqali avtomatik hisoblanadi).*

---

## 8-Ma'ruza: Graflar nazariyasiga kirish

- **Tarix:** 1736-yil Leonhard Eyler "Kyonigsbergning 7 ko'prigi" masalasini yechib, graflar nazariyasiga asos solgan.
- **Ta'rif:** $G = (V, E)$, bu yerda $V$ — tugunlar (Vertices), $E$ — qirralar (Edges) to'plami.
- **Terminlar:** Qo'shni tugunlar, insidentlik, sirtmoq (loop, darajaga $+2$ qo'shadi), karrali qirralar, oddiy graf (sirtmoq va karrali qirrasiz).

### Qo'l berib ko'rishish lemmasi (Handshaking Lemma)
Yo'naltirilmagan grafda barcha tugunlar darajalari yig'indisi qirralar sonining ikki barobariga teng:
$$\sum_{v \in V} \deg(v) = 2|E|$$
**Muhim natija:** Har qanday grafda toq darajali tugunlar soni doimo **juft** bo'ladi.

### Yo'naltirilgan graflar (Digraflar)
Har bir yoy yo'nalishga ega: $\deg^-(v)$ (kirish darajasi) va $\deg^+(v)$ (chiqish darajasi):
$$\sum_{v \in V} \deg^-(v) = \sum_{v \in V} \deg^+(v) = |E|$$

### Maxsus graflar
- **To'liq graf ($K_n$):** Har bir tugun qolgan barchasi bilan ulangan. $|E| = C_n^2 = \frac{n(n-1)}{2}$.
- **Ikki bo'lakli graf ($K_{m,n}$):** Tugunlar $V_1, V_2$ ga bo'linadi; toq uzunlikdagi sikllar (masalan, uchburchak) bo'lmaydi. $|V| = m+n$, $|E| = m \cdot n$.
- **Daraxt (Tree):** Siklsiz bog'lamli graf, $|E| = |V| - 1$.

### Qidiruv algoritmlari (8-Amaliyot)
- **DFS (Chuqurlikka qidirish):** `Stack` (LIFO) yoki rekursiyaga tayanadi, `visited` to'plami sikllardan saqlaydi.
- **BFS (Kenglikka qidirish):** `Queue` (FIFO) ga tayanadi; **tarozisiz graflarda eng qisqa yo'lni** kafolatlaydi.
- Ikkalasining ham vaqt murakkabligi qo'shnilik ro'yxatida $O(V + E)$. Tarozili graflarda eng qisqa yo'l uchun **Dijkstra** yoki **$A^*$** ishlatiladi.

---

## 9-Ma'ruza: Graflar uchun ma'lumotlar tuzilmalari

1. **Geometrik ifodalanish va Izomorfizm ($G_1 \cong G_2$):**  
   Chizilishi har xil bo'lsa ham, ulanish topologiyasi bir xil bo'lgan graflar izomorf deyiladi.
   - **Planar graf:** Qirralari kesishmasdan tekislikka chiziladigan graf (PCB/mikrosxema dizayni).
   - **Eyler formulasi (planar graf uchun):** $|V| - |E| + |F| = 2$ ($|F|$ — sohalar soni).

2. **Ko'phadlar yordamida berish:**
   - **Xarakteristik ko'phad:** $P_G(\lambda) = \det(\lambda I - A)$ (ildizlari — graf spektri).
   - **Xromatik ko'phad $P_G(k)$:** Qo'shni tugunlarni bir xil rangga bo'yamasdan $k$ ta rang bilan bo'yash usullari soni (registr taqsimoti, dars jadvali, Wi-Fi chastotalari).

3. **Nested Map (Ichma-ich lug'at / `dict of dict`):**
   `graph[u][v] = weight`. Siyrak graflar uchun eng optimal: xotira $O(V+E)$, qirra tekshirish $O(1)$.

4. **Qo'shnilik matritsasi ($A = [a_{ij}]$, $|V| \times |V|$):**
   - Yo'naltirilmagan grafda $A = A^T$; satr yig'indisi $\deg(v_i)$; oddiy grafda $\text{Tr}(A) = 0$.
   - **Daraja teoremasi:** $A^k$ matritsaning $(i,j)$ elementi $i$ dan $j$ ga uzunligi aynan $k$ qadamli marshrutlar soniga teng. $\text{Tr}(A^2) = 2|E|$.

5. **Insidentlik matritsasi ($B = [b_{ij}]$, $|V| \times |E|$):**
   - Yo'naltirilmaganda: $b_{ij} \in \{0, 1\}$, har bir ustun yig'indisi $= 2$.
   - Yo'naltirilganda: $b_{ij} = -1$ (chiqish), $+1$ (kirish), $0$; har bir ustun yig'indisi $= 0$.
   - **Laplas matritsasi:** $L = B_{\text{dir}} B_{\text{dir}}^T = D - A$. Gipergraflar va elektr zanjirlar (Kirxgof qonuni $B \cdot I = 0$) uchun qulay.

| Tuzilma | Xotira | $(u,v)$ qidirish | Qo'shnilarni olish |
| :--- | :---: | :---: | :---: |
| **Nested Map** | $O(V + E)$ | $O(1)$ o'rtacha | $O(\deg(u))$ |
| **Qo'shnilik matritsasi ($A$)** | $O(V^2)$ | $O(1)$ aniq | $O(V)$ |
| **Insidentlik matritsasi ($B$)** | $O(V \cdot E)$ | $O(E)$ | $O(E)$ |

---

## 10-Ma'ruza: Graflar ustida amallar. Eyler, Gamilton va Planar graflar

### Graflar ustida amallar
- **Birlashma ($G_1 \cup G_2$):** $(V_1 \cup V_2, E_1 \cup E_2)$.
- **Kesishma ($G_1 \cap G_2$):** $(V_1 \cap V_2, E_1 \cap E_2)$.
- **To'ldiruvchi graf ($\bar{G}$):** $|E(G)| + |E(\bar{G})| = \frac{n(n-1)}{2}$.
- **Biriktirish ($G_1 + G_2$):** $V_1 \cap V_2 = \emptyset$ bo'lganda barcha $V_1$ va $V_2$ tugunlari o'zaro bog'lanadi. $|E| = |E_1| + |E_2| + |V_1||V_2|$. Misol: G'ildirak grafi $W_n = C_n + K_1$, $K_{m,n} = \bar{K}_m + \bar{K}_n$.
- **Dekart ko'paytma ($G_1 \square G_2$):** $V = V_1 \times V_2$, $|V| = |V_1||V_2|$, $|E| = |V_1||E_2| + |V_2||E_1|$. Grid ($P_m \square P_n$) va Giperkub ($Q_n$) shu amal bilan quriladi.

### Harakatlanish tushunchalari
1. **Marshrut (Walk):** qirra va tugun takrorlanishi mumkin.
2. **Zanjir (Trail):** qirralar takrorlanmaydi, tugunlar takrorlanishi mumkin.
3. **Oddiy zanjir / Yo'l (Path):** qirra ham, tugun ham takrorlanmaydi.
4. **Sikl (Cycle):** yopiq oddiy zanjir ($\text{boshi} = \text{oxiri}$).

### Eyler va Gamilton graflari
- **Eyler grafi (barcha QIRRALARDAN 1 marta o'tish):**
  - **Eyler sikli** mavjud $\iff$ barcha tugunlar darajasi **juft**.
  - **Eyler zanjiri** (ochiq) mavjud $\iff$ **aynan 2 ta** toq darajali tugun bor.
  - Tekshirish vaqti: $O(V)$.
- **Gamilton grafi (barcha TUGUNLARDAN 1 marta o'tish, TSP — NP-to'liq):**
  - **Dirak teoremasi ($n \ge 3$):** Agar $\forall v \in V : \deg(v) \ge \frac{n}{2}$ bo'lsa, Gamilton sikli mavjud.
  - **Ore teoremasi ($n \ge 3$):** Qo'shni bo'lmagan har qanday $(u,v) \notin E$ uchun $\deg(u) + \deg(v) \ge n$ bo'lsa, Gamilton sikli mavjud.

### Planar graflar va Kuratovskiy teoremasi
- **Kuratovskiy teoremasi:** Graf planar bo'lishi uchun uning tarkibida $K_5$ yoki $K_{3,3}$ ga gomeomorf qism-graf bo'lmasligi zarur va yetarli.
- **Planarlik chegaralari:**
  - Umumiy bog'lamli planar graf ($|V| \ge 3$): $|E| \le 3|V| - 6$. ($K_5$: $10 \le 9$ — xato).
  - Uchburchaksiz planar graf: $|E| \le 2|V| - 4$. ($K_{3,3}$: $9 \le 8$ — xato).

---

## 11-Ma'ruza: Daraxtlar, xossalari va Ostov daraxti (MST)

### Bog'lamlilik va Tarmoq zaifliklari
- **Komponentalar soni $c(G)$:** Bog'lamli grafda $c(G) = 1$.
- **Ko'prik (Bridge):** O'chirilsa $c(G - e) > c(G)$ bo'ladigan qirra (hech qanday siklga kirmaydi).
- **Artikulyatsiya nuqtasi (Cut-vertex):** O'chirilsa $c(G - v) > c(G)$ bo'ladigan tugun.
- **Uitni tengsizligi:** $\kappa(G) \le \lambda(G) \le \delta(G)$ (tugun bog'lamliligi $\le$ qirra bog'lamliligi $\le$ minimal daraja).
- **Metrika:** Masofa $d(u,v)$, Eksentritet $e(v) = \max_u d(v,u)$, Radius $\text{rad}(G) = \min e(v)$, Diametr $\text{diam}(G) = \max e(v)$, Markaz $C(G) = \{v \mid e(v) = \text{rad}(G)\}$.

### Daraxtlar va ularning xossalari
- **Daraxt (Tree):** Siklsiz bog'lamli graf. $|E| = |V| - 1$.
- **O'rmon (Forest):** Siklsiz graf ($c$ ta komponentali o'rmonda $|E| = |V| - c$).
- **Barg (Leaf):** $\deg(v) = 1$ bo'lgan tugun. $n \ge 2$ tugunli har qanday daraxtda **kamida 2 ta barg** bor ($\sum \deg = 2n - 2$).
- **5 ta ekvivalent xossa:** (1) Bog'lamli va siklsiz; (2) Har 2 tugun orasida yagona yo'l bor; (3) Bog'lamli va $|E|=n-1$ (barcha qirralar ko'prik); (4) Siklsiz va $|E|=n-1$; (5) Siklsiz va 1 ta qirra qo'shilsa yagona sikl hosil bo'ladi.
- **Binar daraxtlar:** $k$-darajada max $2^k$ tugun; balandligi $h$ da max $2^{h+1}-1$ tugun; to'liq binar daraxtda barglar $L = I + 1$.
- **Jordan teoremasi:** Har qanday daraxtning markazi **1 ta** yoki o'zaro qo'shni **2 ta** tugundan iborat (barglarni qavatma-qavat o'chirish orqali topiladi).
- **Keli formulasi:** $n$ ta raqamlangan tugun ustidagi turli daraxtlar soni $T_n = n^{n-2}$. **Prifer kodi** uzunligi $n - 2$ ga teng.

### Ostov daraxti (Spanning Tree) va MST
- **Ostov daraxti:** Grafning barcha tugunlarini o'z ichiga olgan daraxt qism-graf.
- **Siklomatik son (xordalar soni):** $\nu(G) = |E| - |V| + 1$.
- **Kirxgofning matritsaviy daraxtlar teoremasi:** Laplas matritsasi $L = D - A$ dan ixtiyoriy 1 ta qator va 1 ta ustun o'chirilib hisoblangan $(n-1)\times(n-1)$ minor determinanti grafdagi jami ostov daraxtlar soniga teng.
- **Minimal Ostov Daraxti (MST):** Umumiy og'irligi $\sum_{e \in T} w(e)$ minimal bo'lgan ostov daraxt:
  - **Kruskal algoritmi:** Qirralarni og'irligi bo'yicha saralab, sikl bermaydiganlarini qo'shib boradi (**DSU / Union-Find**). Murakkabligi: $O(E \log E)$. Siyrak graflar uchun qulay.
  - **Prim algoritmi:** Bitta tugundan boshlab daraxtni eng arzon qo'shni qirra orqali o'stiradi (**Min-Heap / Priority Queue**). Murakkabligi: $O(E \log V)$. Zich graflar uchun qulay.
  - **IT tatbiqi:** Tarmoqlarda **STP (Spanning Tree Protocol, IEEE 802.1D)** — Broadcast Storm'ning oldini oladi; B-Tree, DOM, Merkle daraxti, optik tolali tarmoqlar.
