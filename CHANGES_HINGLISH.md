# BookWorms Lib — Kya kya update hua

## App mein ab kya kaam karta hai

- Home page par sample ya apni books ki collection dekh sakte ho.
- Search se collection aur Open Library dono mein books dhoondh sakte ho.
- Book card par click karne se us book ka details page khulta hai.
- Details mein cover, author, genre, saal, pages, rating aur description dikhte hain.
- PDF URL diya ho to **Read Book** button se PDF naye tab mein khulti hai.
- Admin page se book add aur delete kar sakte ho.
- Book add karte waqt cover URL, PDF URL aur rating bhi de sakte ho.
- Profile page mein saved books ke hisaab se reading stats dikhte hain.
- Supabase setup na ho to bhi app chalti hai; books isi browser mein save hoti hain.
- Supabase connect karne par books cloud database mein save hoti hain aur devices
  ke beech share ho sakti hain.

## Code mein kiye gaye kaam

- Supabase URL mein galti se `/rest/v1` add ho to app usse theek karti hai.
- Supabase Publishable key aur purani anon key dono supported hain.
- Database khud book ka numeric ID banata hai; add karte waqt duplicate ID nahi bheji jaati.
- PDF URL `pdf_url` field mein read aur save hota hai.
- Cover/PDF URL aur rating ke liye validation add ki hai.
- Collection ya detail load na ho to error aur retry option dikhte hain.
- Sample SQL schema ko purani table ke saath compatible rakha; `pdf_url` column
  safely add hota hai aur sample books dobara SQL chalane par duplicate nahi hoti.
- Setup, environment variables, PDF URL aur local/cloud mode ke instructions
  README aur docs mein update kiye.

## Project chalane ka tareeqa

1. ZIP extract karke `bookworms-lib` folder VS Code mein kholo.
2. VS Code Terminal kholo.
3. Pehli baar ye command chalao:

   ```bash
   npm install
   ```

4. Phir app chalao:

   ```bash
   npm run dev
   ```

5. Terminal mein diye gaye `http://localhost:5173/` link ko browser mein kholo.

Supabase ke bina bhi books add/delete karke app test kar sakte ho. Is mode mein
data sirf usi browser mein rehta hai. Devices ke beech data share karne ke liye
`.env` mein Supabase Project URL aur Publishable key set karo, phir
`supabase/schema.sql` ko Supabase SQL Editor mein chalao.

## PDF ke baare mein

PDF file Supabase Storage ke public bucket mein upload karo, uska public URL
Admin page ke **PDF URL** field mein paste karo. Abhi PDF browser ke naye tab
mein khulti hai; app ke andar page-by-page reader baad ke feature ke liye rakha
gaya hai.

## Zaroori note

- `.env` aur Supabase secret/service-role key ZIP mein nahi rakhe gaye.
- Supabase na ho to local storage use hota hai; local data cloud par nahi jaata.
- Is demo ka Supabase SQL anonymous book add/delete allow karta hai, login nahi
  lagata. Public production site par use karne se pehle write access secure karna
  zaroori hai.
