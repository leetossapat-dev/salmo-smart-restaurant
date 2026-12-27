import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ShoppingBag, Plus, Minus, X, Search, Fish, CheckCircle2, Calendar } from 'lucide-react'
import './style.css'

const money = n => new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 }).format(Number(n || 0))

const MENU = [
  {id:'sal-001',name:'แซลมอนซาชิมิ (100g)',description:'แซลมอนนอร์เวย์สด 100 กรัม',price:159,category:'salmon',image:'https://images.unsplash.com/photo-1579871494447-9811cf80d66b?w=600&q=80'},
  {id:'sal-002',name:'แซลมอนซาชิมิ (200g)',description:'แซลมอนนอร์เวย์สด 200 กรัม',price:299,category:'salmon',image:'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80'},
  {id:'sal-003',name:'ข้าวหน้าแซลมอน',description:'ข้าวญี่ปุ่นหน้าแซลมอนสด',price:189,category:'salmon',image:'https://images.unsplash.com/photo-1564489563601-c53cfc451e93?w=600&q=80'},
  {id:'sal-004',name:'ข้าวหน้าแซลมอนเบิร์น',description:'แซลมอนเบิร์นไฟหอม',price:199,category:'salmon',image:'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=600&q=80'},
  {id:'sal-005',name:'แซลมอนดองซีอิ๊ว',description:'แซลมอนดองซีอิ๊ว',price:199,category:'salmon',image:'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&q=80'},
  {id:'sal-006',name:'ยำแซลมอน',description:'แซลมอนสดคลุกน้ำยำ',price:189,category:'salmon',image:'https://images.unsplash.com/photo-1625938145744-e380515399b7?w=600&q=80'},
  {id:'chi-001',name:'ไก่คาราอาเกะ',description:'ไก่ทอดสไตล์ญี่ปุ่น',price:99,category:'chicken',image:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80'},
  {id:'chi-002',name:'ข้าวไก่เทอริยากิ',description:'ไก่ย่างซอสเทอริยากิ',price:129,category:'chicken',image:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80'},
  {id:'chi-003',name:'ข้าวแกงกะหรี่ไก่ทอด',description:'แกงกะหรี่ญี่ปุ่นกับไก่ทอด',price:139,category:'chicken',image:'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80'},
  {id:'chi-004',name:'ไก่ทอดทงคัตสุ',description:'ไก่ทอดกรอบ',price:129,category:'chicken',image:'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80'},
  {id:'beef-001',name:'ข้าวหน้าเนื้อญี่ปุ่น',description:'ข้าวหน้าเนื้อสไลซ์',price:159,category:'beef',image:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80'},
  {id:'beef-002',name:'ข้าวหน้าเนื้อยากินิคุ',description:'เนื้อย่างยากินิคุ',price:169,category:'beef',image:'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80'},
  {id:'sea-001',name:'กุ้งเทมปุระ',description:'กุ้งชุบแป้งทอด',price:129,category:'seafood',image:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80'},
  {id:'sea-002',name:'ข้าวหน้ากุ้งเทมปุระ',description:'ข้าวญี่ปุ่นกับกุ้งเทมปุระ',price:149,category:'seafood',image:'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=600&q=80'},
  {id:'sea-003',name:'ข้าวยำทะเลญี่ปุ่น',description:'ข้าวยำรวมทะเล',price:139,category:'seafood',image:'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80'},
  {id:'sea-004',name:'อุด้งทะเล',description:'อุด้งน้ำซุปรวมทะเล',price:159,category:'seafood',image:'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=600&q=80'},
  {id:'sea-005',name:'ยำกุ้งสด',description:'กุ้งสดคลุกน้ำยำ',price:149,category:'seafood',image:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80'},
  {id:'snack-001',name:'ทาโกะยากิ',description:'ทาโกะยากิไส้ปลาหมึก',price:89,category:'snack',image:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80'},
  {id:'snack-002',name:'เกี๊ยวซ่าไก่',description:'เกี๊ยวซ่าไส้ไก่ทอด',price:89,category:'snack',image:'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80'},
  {id:'snack-003',name:'เฟรนช์ฟรายส์',description:'มันฝรั่งทอดกรอบ',price:69,category:'snack',image:'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=600&q=80'},
  {id:'snack-004',name:'สลัดสาหร่าย',description:'สาหร่ายญี่ปุ่นปรุงรส',price:79,category:'snack',image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80'},
  {id:'snack-005',name:'ไข่หวานญี่ปุ่น',description:'ไข่หวานสไตล์ญี่ปุ่น',price:69,category:'snack',image:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80'},
  {id:'sus-001',name:'ซูชิแซลมอน (2 คำ)',description:'ซูชิแซลมอนสด',price:79,category:'sushi',image:'https://images.unsplash.com/photo-1579871494447-9811cf80d66b?w=600&q=80'},
  {id:'sus-002',name:'ซูชิแซลมอนเบิร์น (2 คำ)',description:'ซูชิแซลมอนเบิร์นไฟ',price:89,category:'sushi',image:'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=600&q=80'},
  {id:'sus-003',name:'แซลมอนโรล (6 คำ)',description:'โรลแซลมอน',price:189,category:'sushi',image:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=80'},
  {id:'sus-004',name:'มากิปูอัด (6 คำ)',description:'มากิไส้ปูอัด',price:79,category:'sushi',image:'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=600&q=80'},
  {id:'drink-001',name:'ชาเขียว',description:'ชาเขียวร้อน/เย็น',price:49,category:'drink',image:'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80'},
  {id:'drink-002',name:'มัทฉะลาเต้',description:'มัทฉะลาเต้',price:69,category:'drink',image:'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=600&q=80'},
  {id:'drink-003',name:'ชาไทย',description:'ชาไทยเย็น',price:45,category:'drink',image:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80'},
  {id:'drink-004',name:'ยูซุโซดา',description:'โซดายูซุ',price:59,category:'drink',image:'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=80'},
  {id:'drink-005',name:'โค๊ก',description:'โค๊กเย็น',price:25,category:'drink',image:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&q=80'},
  {id:'des-001',name:'ไอศกรีมมัทฉะ',description:'ไอศกรีมมัทฉะ',price:59,category:'dessert',image:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80'},
  {id:'des-002',name:'ไอศกรีมช็อกโกแลต',description:'ไอศกรีมช็อกโกแลต',price:59,category:'dessert',image:'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80'},
  {id:'des-003',name:'ไอศกรีมสตรอว์เบอร์รี่',description:'ไอศกรีมสตรอว์เบอร์รี่',price:59,category:'dessert',image:'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80'}
]

const CATEGORIES = [
  {id:'all',name:'ทั้งหมด'},
  {id:'salmon',name:'แซลมอน'},
  {id:'chicken',name:'ไก่'},
  {id:'beef',name:'เนื้อวัว'},
  {id:'seafood',name:'กุ้งและทะเล'},
  {id:'snack',name:'เมนูกินเล่น'},
  {id:'sushi',name:'ซูชิ & โรล'},
  {id:'drink',name:'เครื่องดื่ม'},
  {id:'dessert',name:'ไอศกรีม'}
]

function App() {
  const [active, setActive] = useState('all')
  const [cart, setCart] = useState({})
  const [search, setSearch] = useState('')
  const [showCart, setShowCart] = useState(false)
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState('')
  const [note, setNote] = useState('')
  const [showBooking, setShowBooking] = useState(false)
  const [booking, setBooking] = useState({ date: '', time: '', guests: 2, name: '', phone: '', note: '' })
  const [bookingSending, setBookingSending] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState('')

  const visible = useMemo(() => MENU.filter(i =>
    (active === 'all' || i.category === active) &&
    (!search || `${i.name} ${i.description}`.toLowerCase().includes(search.toLowerCase()))
  ), [active, search])

  const count = Object.values(cart).reduce((a, b) => a + b.qty, 0)
  const total = Object.values(cart).reduce((a, b) => a + b.qty * Number(b.item.price), 0)

  const change = (item, delta) => setCart(old => {
    const next = { ...old }, qty = (next[item.id]?.qty || 0) + delta
    if (qty <= 0) delete next[item.id]
    else next[item.id] = { item, qty }
    return next
  })

  const submit = () => {
    if (!count) return
    setSending(true)
    setTimeout(() => {
      setSuccess(`รับออเดอร์แล้ว #ตาะ${Math.floor(Math.random()*9000+1000)}`)
      setCart({})
      setNote('')
      setSending(false)
      setShowCart(false)
    }, 800)
  }

  const submitBooking = () => {
    if (!booking.date || !booking.time || !booking.name || !booking.phone) {
      alert('กรุณากรอกข้อมูลให้ครบ')
      return
    }
    setBookingSending(true)
    setTimeout(() => {
      setBookingSuccess(`จองโต๊ะสำเร็จ! ${booking.date} เวลา ${booking.time} (${booking.guests} ท่าน)`)
      setBooking({ date: '', time: '', guests: 2, name: '', phone: '', note: '' })
      setBookingSending(false)
      setShowBooking(false)
    }, 700)
  }

  return <div className="app">
    <header className="hero">
      <div className="hero-bg"></div>
      <nav className="nav">
        <div className="nav-left">
          <Fish size={28} color="#4af" />
          <span className="nav-logo">SALMO</span>
        </div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#menu">Menu</a>
          <a href="#">About</a>
          <a href="#">Promotion</a>
          <a href="#">Contact</a>
        </div>
        <div className="nav-right">
          <button className="nav-btn" onClick={()=>setShowBooking(true)}><Calendar size={14}/></button>
          <button className="nav-btn" onClick={()=>setShowBooking(true)}><Calendar size={14}/></button>
        </div>
      </nav>

      <div className="hero-content">
        <div className="hero-kicker">PREMIUM JAPANESE CUISINE</div>
        <h1 className="hero-title">SALMO</h1>
        <div className="hero-sub">TASTE THE EXCELLENCE</div>
        <a href="#menu" className="hero-cta">ดูเมนูทั้งหมด →</a>
      </div>

      <div className="hero-features">
        <div>◆ Premium Quality</div>
        <div>● 100% Halal</div>
        <div>🛵 Fast Delivery</div>
      </div>
      <div className="wave"></div>
    </header>

    <main id="menu">
      <div className="section-head">
        <div><span style={{color:'#8a7546',fontSize:11,letterSpacing:2}}></span><h2>เมนูอาหาร</h2></div>
        <div className="search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ค้นหาเมนู"/></div>
      </div>
      <div className="categories">
        {CATEGORIES.map(c=><button key={c.id} className={active===c.id?'active':''} onClick={()=>setActive(c.id)}>{c.name}</button>)}
      </div>
      <div className="menu-grid">
        {visible.map(item=><article className="food-card" key={item.id}
          <div className="food-image"><img src={item.image} alt={item.name} loading="lazy"/></div>
          <div className="food-info"><h3>{item.name}</h3><p>{item.description}</p><div className="food-bottom"><strong>฿{money(item.price)}</strong><button className="add" onClick={()=>change(item,1)}><Plus size={15}/></button></div></div>
          {cart[item.id] && <div className="quantity"><button onClick={()=>change(item,-1)}><Minus size={12}/></button><b>{cart[item.id].qty}</b><button onClick={()=>change(item,1)}><Plus size={12}/></button></div>}
        </article>)}
        {!visible.length && <div className="empty">ไม่พบเมนูที่ค้นหา</div>}
      </div>
    </main>

    <footer><span>SALMO</span><small>FRESHNESS IN EVERY BITE</small></footer>

    {count>0 && <button className="cart-float" onClick={()=>setShowCart(true)}><span><ShoppingBag size={18}/></span><b>฿{money(total)}</b></button>}

    {showCart && <div className="overlay" onClick={()=>setShowCart(false)}><div className="cart-panel" onClick={e=>e.stopPropagation()}>
      <div className="cart-head"><h2>รายการที่เลือก</h2><button onClick={()=>setShowCart(false)}><X/></button></div>
      {Object.values(cart).map(({item,qty})=><div className="cart-line" key={item.id}><div><b>{item.name}</b><small>฿{money(item.price)} × {qty}</small></div><div className="stepper"><button onClick={()=>change(item,-1)}><Minus size={14}/></button>{qty}<button onClick={()=>change(item,1)}><Plus size={14}/></button></div></div>)}
      <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="หมายเหตุเพิ่ม (ถ้ามี)"/>
      <div className="total-line"><span>ยอดรวม</span><b>฿{money(total)}</b></div>
      <button className="submit" disabled={sending} onClick={submit}>{sending?'กำลังส่ง...':'ยืนยันสั่งอาหาร'}</button>
    </div></div>}

    {showBooking && <div className="overlay" onClick={()=>setShowBooking(false)}>
      <div className="cart-panel" onClick={e=>e.stopPropagation()} style={{maxWidth:420}}>
        <div className="cart-head"><h2>จองโต๊ะออนไลน์</h2><button onClick={()=>setShowBooking(false)}><X/></button></div>
        <div style={{display:'flex',flexDirection:'column',gap:12,marginTop:8}}>
          <input type="date" value={booking.date} onChange={e=>setBooking({...booking,date:e.target.value})} style={{padding:12,border:'1px solid #e0d8cc',borderRadius:10,font:'inherit'}} />
          <select value={booking.time} onChange={e=>setBooking({...booking,time:e.target.value})} style={{padding:12,border:'1px solid #e0d8cc',borderRadius:10,font:'inherit'}}>
            <option value="">เลือกเวลา</option>
            {['11:00','12:00','13:00','17:00','18:00','19:00','20:00'].map(t=><option key={t} value={t}>{t}</option>)}
          </select>
          <select value={booking.guests} onChange={e=>setBooking({...booking,guests:Number(e.target.value)})} style={{padding:12,border:'1px solid #e0d8cc',borderRadius:10,font:'inherit'}}>
            {[1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>{n} ท่าน</option>)}
          </select>
          <input placeholder="ชื่อ-นามสกุล" value={booking.name} onChange={e=>setBooking({...booking,name:e.target.value})} style={{padding:12,border:'1px solid #e0d8cc',borderRadius:10,font:'inherit'}} />
          <input placeholder="เบอร์โทรศัพท์" value={booking.phone} onChange={e=>setBooking({...booking,phone:e.target.value})} style={{padding:12,border:'1px solid #e0d8cc',borderRadius:10,font:'inherit'}} />
          <textarea placeholder="หมายเหตุ (ถ้ามี)" value={booking.note} onChange={e=>setBooking({...booking,note:e.target.value})} style={{padding:12,border:'1px solid #e0d8cc',borderRadius:10,font:'inherit',minHeight:70}} />
          <button className="submit" disabled={bookingSending} onClick={submitBooking}>{bookingSending?'กำลังจอง...':'ยืนยันจองโต๊ะ'}</button>
        </div>
      </div>
    </div>}

    {success && <div className="success" onClick={()=>setSuccess('')}><CheckCircle2/> {success} <button onClick={()=>setSuccess('')}><X size={16}/></button></div>}
    {bookingSuccess && <div className="success" onClick={()=>setBookingSuccess('')}><CheckCircle2/> {bookingSuccess} <button onClick={()=>setBookingSuccess('')}><X size={16}/></button></div>}
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
