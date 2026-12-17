# SALMO Smart Restaurant

เว็บไซต์ QR Ordering สำหรับร้าน SALMO พัฒนาด้วย React + Vite + Supabase

## เริ่มต้นใช้งาน
1. ติดตั้ง Node.js 20 ขึ้นไป
2. คัดลอก `.env.example` เป็น `.env`
3. ใส่ Supabase URL และ publishable key
4. รัน `npm install`
5. รัน `npm run dev`

## QR โต๊ะ
รองรับ `?table=1` หรือ `?token=<qr_token>` โดยต้องใช้ URL ที่ deploy แล้วสร้าง QR แยกสำหรับโต๊ะ 1–15

## Deploy บน Render
ใช้ Static Site, Build Command `npm install && npm run build`, Publish Directory `dist`
กำหนด Environment Variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## หมายเหตุ
- ข้อมูลเมนูและรูปภาพต้องตรวจสอบ/ใส่รูปจริงของร้านก่อนเปิดใช้งาน
- ต้องตรวจสอบ RLS และทดสอบการสั่งซื้อจริงก่อนเปิดให้ลูกค้าใช้
- ห้ามใส่ Supabase service_role key ใน frontend
