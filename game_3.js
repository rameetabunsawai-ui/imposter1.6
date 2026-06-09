import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, set, get, update, onValue, push, remove, off }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// ===== FIREBASE =====
const firebaseConfig = {
  apiKey: "AIzaSyD6hQyccpE3zWFIAJqb0CNjCQDphSSkhLQ",
  authDomain: "imposter-game-a52fe.firebaseapp.com",
  databaseURL: "https://imposter-game-a52fe-default-rtdb.firebaseio.com",
  projectId: "imposter-game-a52fe",
  storageBucket: "imposter-game-a52fe.firebasestorage.app",
  messagingSenderId: "780526330553",
  appId: "1:780526330553:web:c8deff5771d5b117a13168",
  measurementId: "G-QLR98CHCK1"
};
const app = initializeApp(firebaseConfig);
const db  = getDatabase(app);

// ===== WORD LIST =====
const WORDS = [
  // 🐾 สัตว์บก
  'สุนัข','แมว','หมู','ไก่','วัว','ควาย','แกะ','แพะ','ม้า','ลา',
  'ช้าง','เสือ','สิงโต','หมี','ลิง','กระต่าย','หนู','กระรอก','เม่น','อีเห็น',
  'จิ้งจอก','หมาป่า','กวาง','เก้ง','กระทิง','ยีราฟ','ฮิปโปโปเตมัส','แรด','ม้าลาย','ลีเมอร์',
  'ชะมด','นาก','บีเวอร์','ตัวนิ่ม','อาร์มาดิลโล','กอริลลา','ชิมแปนซี','อุรังอุตัง','ลิงบาบูน','ลิงมาร์โมเสต',
  'เสือดาว','เสือชีตาห์','เสือพูม่า','แมวป่า','แมวดาว','หมาจิ้งจอก','หมาแรคคูน','ตัวมังกร','จิ้งเหลน','กิ้งก่า',
  // 🐦 นก
  'นกแก้ว','นกกระจอก','นกพิราบ','นกเป็ด','ห่าน','ไก่งวง','นกนางนวล','นกอินทรี','นกเค้าแมว','นกฮูก',
  'นกกระเรียน','นกกระสา','นกกระเต็น','นกกาเหว่า','นกเขา','นกกา','นกไก่ฟ้า','นกยูง','นกกระทา','นกโรบิน',
  'นกฟลามิงโก','นกทูแคน','นกแร้ง','นกอัลบาทรอส','นกเพนกวิน','นกฮัมมิงเบิร์ด','นกสตาร์ลิ่ง','นกมาคอว์',
  // 🐟 สัตว์น้ำ
  'ปลาทอง','ปลาดาบ','ปลาฉลาม','ปลาวาฬ','โลมา','ปลาหมึก','กุ้ง','ปู','หอย','แมงกะพรุน',
  'ปลาแซลมอน','ปลาทูน่า','ปลาคาร์พ','ปลานีโม','ปลาปักเป้า','ปลาสิงโต','ปลาเสือตอ','ปลาช่อน','ปลาดุก','ปลาตะเพียน',
  'ปลาหมอ','ปลากะพง','ปลาเก๋า','ปลาอินทรี','ปลาเข็ม','ปลาแฮมเมอร์เฮด','ปลากระเบน','ปลามังกร','ปลาไหล','ปลาปอด',
  'ปูม้า','ปูทะเล','กุ้งมังกร','กุ้งก้ามกราม','หอยนางรม','หอยแมลงภู่','หอยเชลล์','ปลาหมึกยักษ์','วาฬสีน้ำเงิน','วาฬหลังค่อม',
  'แมวน้ำ','สิงโตทะเล','วอลรัส','เต่าทะเล','จระเข้น้ำเค็ม','อีกัวน่าทะเล','งูทะเล',
  // 🦋 แมลง
  'ผีเสื้อ','มด','ผึ้ง','แตน','แมลงวัน','ยุง','จักจั่น','แมลงทับ','หิ่งห้อย','ตั๊กแตน',
  'ด้วง','แมลงสาบ','ตะขาบ','แมงมุม','แมงป่อง','ปลวก','เหา','ไรน้ำ','แมลงปอ','ต่อ',
  // 🌿 พืช
  'กล้วย','มะม่วง','มะพร้าว','ทุเรียน','สับปะรด','แตงโม','มังคุด','ลำไย','ลิ้นจี่','เงาะ',
  'มะนาว','ส้ม','แอปเปิล','องุ่น','สตรอว์เบอร์รี่','บลูเบอร์รี่','เชอร์รี่','พีช','แพร','กีวี',
  'กะหล่ำปลี','แครอต','มันฝรั่ง','มะเขือเทศ','แตงกวา','ฟักทอง','ถั่วฝักยาว','บรอกโคลี','ผักบุ้ง','กะเพรา',
  'โหระพา','ตะไคร้','ขิง','ข่า','พริก','กระเทียม','หอมใหญ่','หอมแดง','ต้นไผ่','ต้นสน',
  'กุหลาบ','บัว','ดาวเรือง','มะลิ','ลีลาวดี','ชบา','เฟื่องฟ้า','ออร์คิด','ทานตะวัน','แคคตัส',
  // 🍕 อาหารและเครื่องดื่ม
  'ข้าวผัด','ผัดไทย','ต้มยำ','แกงเขียวหวาน','ส้มตำ','ลาบ','ก๋วยเตี๋ยว','ข้าวมันไก่','ข้าวหมูแดง','ข้าวสวย',
  'ขนมปัง','เค้ก','คุกกี้','ไอศกรีม','โดนัท','มาการอง','ช็อกโกแลต','ลูกอม','ป๊อปคอร์น','เฟรนช์ฟรายส์',
  'พิซซ่า','เบอร์เกอร์','ฮอทด็อก','แซนด์วิช','ซูชิ','ราเมน','พาสต้า','สปาเก็ตตี้','ลาซานญ่า','ข้าวห่อสาหร่าย',
  'น้ำส้ม','น้ำมะนาว','ชา','กาแฟ','นม','น้ำอัดลม','น้ำผลไม้','สมูทตี้','ชานมไข่มุก','โกโก้',
  // 🏠 สิ่งของในบ้าน
  'โซฟา','เตียง','หมอน','ผ้าห่ม','โต๊ะ','เก้าอี้','ตู้','ชั้นหนังสือ','กระจก','พรม',
  'ไม้กวาด','ไม้ถูพื้น','ถังขยะ','ตะกร้า','กล่อง','ขวด','ถ้วย','จาน','ช้อน','ส้อม',
  'มีด','เขียง','กระทะ','หม้อ','ฝาหม้อ','ที่เปิดกระป๋อง','ที่บีบมะนาว','ที่ตักข้าว','ตะหลิว','ที่กรองชา',
  'ผ้าขนหนู','แปรงสีฟัน','ยาสีฟัน','สบู่','แชมพู','ครีมนวดผม','โลชั่น','กระจกแต่งหน้า','หวี','กรรไกรตัดผม',
  // 📱 เทคโนโลยี
  'โทรศัพท์','คอมพิวเตอร์','แล็ปท็อป','แท็บเล็ต','หูฟัง','ลำโพง','เมาส์','คีย์บอร์ด','จอมอนิเตอร์','เครื่องพิมพ์',
  'กล้อง','กล้องวิดีโอ','โทรทัศน์','รีโมท','แอร์','พัดลม','ตู้เย็น','เครื่องซักผ้า','เครื่องอบผ้า','เตาไมโครเวฟ',
  'เตาอบ','หม้อหุงข้าว','เครื่องปั่น','เครื่องชงกาแฟ','เครื่องทำวาฟเฟิล','เครื่องฉายหนัง','วิทยุ','นาฬิกาปลุก',
  // 🚗 ยานพาหนะ
  'รถยนต์','รถบัส','รถบรรทุก','รถไฟ','รถไฟฟ้า','รถไฟใต้ดิน','เครื่องบิน','เฮลิคอปเตอร์','เรือ','เรือดำน้ำ',
  'จักรยาน','มอเตอร์ไซค์','สกูตเตอร์','รถแทรกเตอร์','รถแบคโฮ','รถพยาบาล','รถดับเพลิง','รถตำรวจ','รถแท็กซี่','รถตุ๊กตุ๊ก',
  'เรือใบ','เรือยนต์','เรือแจว','เรือพาย','เรือบรรทุก','กระสวยอวกาศ','จรวด','ยานอวกาศ','โดรน','บอลลูน',
  // 🏫 สถานที่
  'โรงเรียน','มหาวิทยาลัย','โรงพยาบาล','ตลาด','ห้างสรรพสินค้า','ร้านอาหาร','คาเฟ่','สวนสาธารณะ','ชายหาด','ภูเขา',
  'วัด','โบสถ์','มัสยิด','สนามบิน','สถานีรถไฟ','สถานีตำรวจ','ไปรษณีย์','ธนาคาร','ห้องสมุด','พิพิธภัณฑ์',
  'สวนสัตว์','สวนน้ำ','สนามฟุตบอล','สระว่ายน้ำ','โรงหนัง','โรงละคร','สนามกีฬา','ลานสเก็ต','ลานโบว์ลิ่ง','ลานกีฬา',
  'ป่า','ทุ่งนา','เกาะ','น้ำตก','ถ้ำ','หน้าผา','ทะเลทราย','ทุ่งหญ้า','หนอง','บึง',
  // 🎨 ของใช้ / เครื่องมือ
  'ปากกา','ดินสอ','ยางลบ','ไม้บรรทัด','กรรไกร','เทป','กาว','สมุด','หนังสือ','แฟ้ม',
  'ค้อน','ตะปู','ไขควง','ประแจ','คีม','เลื่อย','สว่าน','ระดับน้ำ','ตลับเมตร','พลั่ว',
  'ถังน้ำ','สายยาง','บัวรดน้ำ','จอบ','เสียม','มีดพร้า','เคียว','รถเข็น','บันได','นั่งร้าน',
  'กระเป๋าเป้','กระเป๋าสะพาย','กระเป๋าเงิน','กระเป๋าเดินทาง','ร่ม','หมวก','ถุงเท้า','รองเท้า','เข็มขัด','แว่นตา',
  // 🎭 บันเทิง / กีฬา
  'ฟุตบอล','บาสเกตบอล','วอลเลย์บอล','เทนนิส','แบดมินตัน','ปิงปอง','กอล์ฟ','ว่ายน้ำ','วิ่ง','ยิมนาสติก',
  'กีตาร์','เปียโน','กลอง','ไวโอลิน','ขลุ่ย','แซกโซโฟน','ทรัมเป็ต','ฮาร์ป','อูคูเลเล่','กีต้าร์เบส',
  'หมากรุก','หมากฮอส','ไพ่','ลูกเต๋า','จิ๊กซอว์','เลโก้','ตุ๊กตา','ของเล่น','โยโย่','ว่าว',
  // 🌍 ธรรมชาติ
  'ดวงอาทิตย์','ดวงจันทร์','ดาว','เมฆ','ฝน','ฟ้าร้อง','ฟ้าแลบ','หิมะ','น้ำแข็ง','ลูกเห็บ',
  'แผ่นดินไหว','ภูเขาไฟ','สึนามิ','พายุ','ลมหมุน','ทอร์นาโด','รุ้งกินน้ำ','พระอาทิตย์ขึ้น','พระอาทิตย์ตก','ดาวตก',
  'ทะเลสาบ','แม่น้ำ','น้ำตก','โอเอซิส','ธารน้ำแข็ง','ปะการัง','ป่าชายเลน','ป่าดงดิบ','ทุ่งดอกไม้','ทุ่งหิมะ',
  // 👔 เครื่องแต่งกาย
  'เสื้อยืด','เสื้อเชิ้ต','เสื้อแจ็กเก็ต','เสื้อโค้ท','เสื้อกันหนาว','เสื้อกล้าม','กางเกงยีนส์','กางเกงขาสั้น','กระโปรง','ชุดราตรี',
  'ชุดกีฬา','ชุดนักเรียน','ชุดพยาบาล','ชุดทหาร','ชุดตำรวจ','ชุดนักบิน','ชุดดำน้ำ','ชุดอวกาศ','ผ้าพันคอ','ถุงมือ',
  // 🏥 อาชีพ / สังคม
  'หมอ','พยาบาล','ครู','ตำรวจ','ทหาร','ดับเพลิง','นักบิน','วิศวกร','สถาปนิก','นักวิทยาศาสตร์',
  'นักดนตรี','นักร้อง','นักแสดง','นักกีฬา','เชฟ','พ่อครัว','ช่างภาพ','ช่างไฟ','ช่างประปา','ช่างซ่อมรถ',
  // 🔬 วิทยาศาสตร์ / อื่นๆ
  'กล้องโทรทรรศน์','กล้องจุลทรรศน์','เทอร์โมมิเตอร์','บาโรมิเตอร์','แม่เหล็ก','หลอดไฟ','แบตเตอรี่','สายไฟ','ปลั๊กไฟ','สวิตช์',
  'ลูกโลก','แผนที่','เข็มทิศ','กล้องส่องทางไกล','นาฬิกา','ปฏิทิน','เครื่องคิดเลข','ไม้ขีดไฟ','เทียน','โคมไฟ',
  'หนังสือพิมพ์','นิตยสาร','จดหมาย','แสตมป์','ซอง','กล่องพัสดุ','ถุงพลาสติก','กล่องกระดาษ','ลังไม้','ถัง',
  // 🐊 สัตว์เลื้อยคลาน / สะเทินน้ำสะเทินบก
  'จระเข้','งูเหลือม','งูเห่า','งูกะปะ','งูทับสมิงคลา','งูจงอาง','กิ้งก่า','ตุ๊กแก','กบ','คางคก',
  'เต่า','ตะพาบ','อิกัวน่า','มังกรโกโมโด','กะปอม','แย้','สัตว์สี่ขา','ซาลาแมนเดอร์','นิวต์','อิ่มก่า',
  // 🦁 สัตว์แปลก / ป่าเขตร้อน
  'เพนกวิน','โคอาลา','จิงโจ้','วอมแบต','ตัวกินมด','ตัวนิ่ม','เม่น','บีเวอร์','ออตเตอร์','แรคคูน',
  'สกั๊งค์','ตัวแบดเจอร์','โอพอสซัม','อาร์มาดิลโล','คาปิบารา','เทเปียร์','ลามะ','อัลปากา','ญาก','บัฟฟาโล',
  'ฉลามวาฬ','ฉลามขาว','ฉลามหัวค้อน','ปลากระโทงดาบ','ปลาบึก','ปลาอะโรวาน่า','ปลาปิรันยา','ปลาแองเกลอร์ฟิช',
  // 🌺 ดอกไม้เพิ่มเติม
  'ดอกลิลลี่','ดอกทิวลิป','ดอกไฮเดรนเยีย','ดอกลาเวนเดอร์','ดอกไอริส','ดอกเดซี่','ดอกพีโอนี','ดอกแมกโนเลีย',
  'ดอกซากุระ','ดอกจามจุรี','ดอกราชพฤกษ์','ดอกอัญชัน','ดอกกระดังงา','ดอกพุทธรักษา','ดอกบานชื่น',
  // 🍜 อาหารเพิ่มเติม
  'ข้าวต้ม','โจ๊ก','ข้าวเหนียว','ข้าวเหนียวมะม่วง','ขนมครก','ขนมถ้วย','ทองหยิบ','ฝอยทอง','ขนมชั้น','วุ้น',
  'แกงมัสมั่น','แกงพะแนง','แกงส้ม','ต้มข่าไก่','ยำวุ้นเส้น','ผัดซีอิ๊ว','ราดหน้า','หอยทอด','ปูผัดผงกะหรี่',
  'สุกี้','หมูกระทะ','ชาบู','บาร์บีคิว','ยำทะเล','แซลมอนซาชิมิ','เทมปุระ','ต้นหอมหมูย่าง','กระเพาะปลา',
  'ขนมจีน','หมี่กรอบ','เส้นหมี่','วุ้นเส้น','บะหมี่','มาม่า','สปาเก็ตตี้คาโบนาร่า','พิซซ่ามาร์เกอร์ริต้า',
  // 🎒 เครื่องใช้ส่วนตัว
  'กระเป๋าถือ','กระเป๋าคลัทช์','กระเป๋าโท้ต','ฟองน้ำอาบน้ำ','ยาสระผม','ครีมบำรุงผิว','น้ำหอม','ลิปสติก',
  'มาสคาร่า','แป้งพัฟ','บลัชออน','อายแชโดว์','ไดร์เป่าผม','เครื่องหนีบผม','มีดโกน','โฟมโกนหนวด',
  // 🏋️ กีฬาและอุปกรณ์
  'ถุงมือมวย','นวม','เสื้อกีฬา','รองเท้าวิ่ง','รองเท้าฟุตบอล','ไม้เทนนิส','ไม้แบดมินตัน','ลูกแบดมินตัน',
  'ลูกเทนนิส','ลูกกอล์ฟ','ไม้กอล์ฟ','สระว่ายน้ำ','แว่นว่ายน้ำ','หมวกว่ายน้ำ','บอร์ดเซิร์ฟ','สโนว์บอร์ด',
  'สกี','รถจักรยานออกกำลังกาย','ลู่วิ่ง','บาร์เบล','ดัมเบล','เสื่อโยคะ','โฮลาฮูป','กระโดดเชือก',
  // 🏛️ สถาปัตยกรรม / โครงสร้าง
  'สะพาน','อุโมงค์','เขื่อน','หอคอย','ประภาคาร','โรงงาน','โกดัง','ศาลา','ซุ้มประตู','กำแพง',
  'รั้ว','ท่าเรือ','สนามบิน','สถานีรถไฟ','ลานจอดรถ','ลิฟต์','บันไดเลื่อน','อาคารสูง','คอนโด','วิลล่า',
  // 🔮 สิ่งของพิเศษ
  'มงกุฎ','คทา','ดาบ','โล่','หอก','ธนู','ลูกศร','กับดัก','กรง','โซ่',
  'กุญแจ','แม่กุญแจ','ลูกแม่กุญแจ','ตู้เซฟ','หีบสมบัติ','แผนที่สมบัติ','นาฬิกาทราย','กระดิ่ง','แตร','ฆ้อง',
  // 🌙 อวกาศ
  'ดาวอังคาร','ดาวพุธ','ดาวศุกร์','ดาวพฤหัส','ดาวเสาร์','ดาวยูเรนัส','ดาวเนปจูน','ดาวพลูโต','ดาวหาง','อุกกาบาต',
  'กาแล็กซี','ทางช้างเผือก','หลุมดำ','ดาวนิวตรอน','ซูเปอร์โนวา','เนบิวลา','กระสวยอวกาศ','สถานีอวกาศ','ดาวเทียม',
  // 🎪 เบ็ดเตล็ด
  'เทียน','ไม้ขีดไฟ','ไฟแช็ก','ถ่านไฟฉาย','ไฟฉาย','แว่นขยาย','กล้องส่องทางไกล','เข็มทิศ','นกหวีด','กลอง',
  'โคมไฟ','โป๊ะไฟ','ม่านบังตา','ผ้าม่าน','มู่ลี่','พัด','พัดจีน','กรอบรูป','แจกัน','ตุ๊กตาหมี',
  'ลูกโป่ง','เทปกาว','หนังยาง','คลิปหนีบกระดาษ','เข็มหมุด','เข็มเย็บผ้า','ด้าย','ผ้า','กระดุม','ซิป',
  // 🐾 สัตว์เพิ่มเติม
  'กระรอกบิน','หมีแพนด้า','หมีขั้วโลก','หมีกริซลี่','หมาป่าอาร์กติก','จิ้งจอกอาร์กติก','กระต่ายหิมะ',
  'นกอีมู','นกกีวี','นกแร้งคอนดอร์','นกเงือก','นกกาบบัว','นกกระเรียนญี่ปุ่น','นกฟินช์','นกแคนารี',
  'ม้าน้ำ','แมงดาทะเล','ปลาดาว','เม่นทะเล','แตงกวาทะเล','ฟองน้ำทะเล','กัลปังหา','ปะการังสมอง',
  'ปลาการ์ตูน','ปลาผีเสื้อ','ปลาแองเจล','ปลาตัวแบน','ปลากระเบนราหู','ปลาฉนาก','ปลาออร์','ปลาบอล',
  'ตะกวด','กิ้งก่าบิน','จิ้งเหลนเขียว','กบต้นไม้','กบลูกดอกพิษ','อึ่งอ่าง','เขียด','งูหลาม',
  // 🍱 อาหารเพิ่ม
  'ข้าวหน้าเป็ด','ข้าวหน้าปลา','หมูทอดกระเทียม','ไก่ทอดน้ำปลา','กุ้งผัดพริกเกลือ','ปลาทอด','ปูนึ่ง',
  'ต้มยำกุ้ง','ต้มยำปลา','แกงจืด','ผัดกะเพราหมู','ผัดกะเพราไก่','ข้าวคลุกกะปิ','ข้าวไข่เจียว',
  'โรตี','แพนเค้ก','วาฟเฟิล','เบเกิล','ครัวซองต์','บริออช','มัฟฟิน','สโคน','ทาร์ต','เอแคลร์',
  'ช็อกโกแลตฟองดู','ไอศกรีมวาฟเฟิล','พุดดิ้ง','ครีมบรูเล','มูส','เชสเค้ก','ทิรามิสุ','นาโปเลียน',
  // 🛋️ เฟอร์นิเจอร์ / ตกแต่ง
  'โซฟาหนัง','โซฟาผ้า','เก้าอี้โยก','เก้าอี้นวด','เปลญวน','ที่นอน','ฟูก','โต๊ะกินข้าว','โต๊ะกาแฟ',
  'ตู้เสื้อผ้า','ตู้รองเท้า','ตู้หนังสือ','ชั้นวาง','โต๊ะทำงาน','โต๊ะเครื่องแป้ง','กระจกยาว','ฉากกั้นห้อง',
  // 🔧 เครื่องมือช่าง
  'สว่านไฟฟ้า','เลื่อยไฟฟ้า','เครื่องเจียร','เครื่องเชื่อม','ปืนยิงตะปู','เครื่องอัดลม','ปั๊มลม',
  'กระดาษทราย','สีทาบ้าน','แปรงทาสี','ลูกกลิ้งทาสี','เทปกาวสีน้ำเงิน','ซิลิโคน','กาวร้อน','ปืนกาวร้อน',
  // 💊 สุขภาพ / การแพทย์
  'เครื่องวัดความดัน','เครื่องวัดไข้','หูฟังแพทย์','เข็มฉีดยา','น้ำเกลือ','ยาพาราเซตามอล','พลาสเตอร์',
  'ผ้าพันแผล','ยาทาแผล','แอลกอฮอล์','สำลี','หน้ากากอนามัย','ถุงมือแพทย์','รถเข็นผู้ป่วย','ไม้ค้ำยัน',
  // 📚 การศึกษา
  'กระดานดำ','ชอล์ก','ไม้เรียว','โปรเจกเตอร์','สมุดรายงาน','แผนที่โลก','ลูกโลก','เข็มชี้','แฟ้มเอกสาร',
  'ปากกาเน้นข้อความ','ปากกาไวท์บอร์ด','กระดานไวท์บอร์ด','โต๊ะเรียน','เก้าอี้เรียน','ล็อกเกอร์','กระดิ่งโรงเรียน',
  // 🎭 ศิลปะ / งานฝีมือ
  'พู่กัน','สีน้ำ','สีอะคริลิก','สีน้ำมัน','ผ้าใบ','ดินน้ำมัน','ดินปั้น','กระดาษโอริกามิ','กรรไกรปักษา',
  'เข็มถัก','ไม้ถัก','ผ้าปักครอสติส','กี่ทอผ้า','กระสวย','เครื่องเย็บผ้า','จักรเย็บผ้า','หัวเข็มเย็บ',
  // 🌐 ดิจิทัล / ไอที
  'เราเตอร์','โมเด็ม','สายแลน','ฮาร์ดดิสก์','แฟลชไดร์ฟ','การ์ดหน่วยความจำ','เว็บแคม','ไมโครโฟน','สแกนเนอร์',
  'จอยสติ๊ก','จอยแพด','คอนโซล','VR Headset','สมาร์ทวอทช์','อีสปอร์ต','แป้นพิมพ์ลัด','เมาส์แพด',
  // 🏖️ กิจกรรมกลางแจ้ง
  'เต็นท์','ถุงนอน','เป้สะพายหลัง','ไฟฉายหัว','เชือก','เบ็ดตกปลา','อวนจับปลา','เรือคายัค','แพยาง',
  'สนอร์เกิล','อุปกรณ์ดำน้ำ','บอร์ดพาย','ว่าวเล่น','ว่าวสูง','สไลเดอร์น้ำ','กระดานโต้คลื่น',
  // 🎄 เทศกาล / พิเศษ
  'ต้นคริสต์มาส','ของขวัญ','ริบบิ้น','โบว์','ลูกโป่งปาร์ตี้','เค้กวันเกิด','เทียนวันเกิด','หน้ากาก','เครื่องแต่งกายฮาโลวีน',
  'โคมลอย','พลุ','ดอกไม้ไฟ','กังหันกระดาษ','นกกระดาษ','โคมกระดาษ','พวงมาลัย','ช่อดอกไม้','ดอกไม้บูชา',
  // เพิ่มครบ 1000
  'ชุดโยคะ','ชุดว่ายน้ำ','บิกินี่','ผ้าซิ่น','ผ้าขาวม้า','โสร่ง','ผ้าคลุมไหล่','สไบ','เสื้อฮาวาย',
  'แหวน','สร้อยคอ','กำไล','ต่างหู','เข็มกลัด','จี้','ทองคำ','เงิน','เพชร','ทับทิม',
  'ไข่มุก','มรกต','แซฟไฟร์','โอปอล','อเมทิสต์','โทแพซ','การ์เนต','อาเกต','เทอร์ควอยส์',
  'กระบอกน้ำ','กระติกน้ำ','กล่องข้าว','ตะเกียบ','ช้อนโต๊ะ','มีดสเต็ก','ส้อมหวาน','ช้อนกาแฟ',
  'ถุงขนม','กระป๋องน้ำอัดลม','ขวดน้ำ','ถ้วยกาแฟ','แก้วน้ำ','โถน้ำ','กาชา','กาน้ำชา',
  'แมงปอ','ตะขาบร้อยขา','กิ้งกือ','ปลิง','ไส้เดือน','แมงมุมทารันทูลา','แมงป่องจักรพรรดิ'
];

// ===== STATE =====
let myName = '', myId = '', roomCode = '', isHost = false;
let roomRef = null, roomListener = null;
let myRole = '', myWord = '';
let hasConfirmedRole = false, allRolesConfirmed = false;
let myVote = '', mySkipVote = null;
let timerInterval = null, timerSeconds = 30;
let pendingListeners = [];
let countdownInterval = null;
let badgeVisible = true;
let isLastTurnOfRound = false; // flag to pause before vote

// ===== HELPERS =====
const $ = id => document.getElementById(id);
const generateId = () => Math.random().toString(36).substr(2, 9);
const generateRoomCode = () => Math.floor(100000 + Math.random() * 900000).toString();
const getRandom = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function spawnConfetti() {
  const el = document.createElement('div');
  el.className = 'confetti';
  document.body.appendChild(el);
  const colors = ['#3b82f6','#93c5fd','#818cf8','#6ee7b7','#f9a8d4','#fde68a','#fb923c'];
  for(let i = 0; i < 70; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;border-radius:${Math.random()>0.5?'50%':'3px'};animation-duration:${1.5+Math.random()*2}s;animation-delay:${Math.random()*0.8}s;`;
    el.appendChild(p);
  }
  setTimeout(() => el.remove(), 4000);
}

// ===== ROLE BADGE (persistent) =====
function showRoleBadge() {
  let badge = $('rolePersistBadge');
  if(!badge) {
    badge = document.createElement('div');
    badge.id = 'rolePersistBadge';
    badge.style.cssText = `
      position:fixed;top:12px;left:12px;z-index:100;
      background:rgba(255,255,255,0.92);
      border:2px solid var(--blue-light);
      border-radius:16px;padding:8px 14px;
      box-shadow:var(--shadow-sm);
      cursor:pointer;
      max-width:160px;
      backdrop-filter:blur(8px);
      transition:all 0.3s;
      font-family:'Nunito',sans-serif;
    `;
    badge.onclick = toggleRoleBadge;
    document.body.appendChild(badge);
  }
  updateRoleBadgeContent(true);
}

function updateRoleBadgeContent(visible) {
  const badge = $('rolePersistBadge');
  if(!badge) return;
  if(visible) {
    const isImp = myRole === 'imposter';
    badge.innerHTML = `
      <div style="font-size:0.6rem;color:var(--text-dim);font-weight:800;letter-spacing:2px;margin-bottom:2px;">บทบาทของฉัน</div>
      <div style="font-weight:900;font-size:0.9rem;color:${isImp?'#dc2626':'#059669'};">
        ${isImp ? '🔪 IMPOSTER' : '✅ ทีม'}
      </div>
      <div style="font-weight:800;font-size:0.85rem;color:var(--blue-dark);margin-top:2px;">
        ${isImp ? '???' : myWord}
      </div>
      <div style="font-size:0.6rem;color:var(--text-dim);margin-top:4px;">👆 แตะเพื่อซ่อน</div>
    `;
    badgeVisible = true;
  } else {
    badge.innerHTML = `<div style="font-size:0.75rem;font-weight:800;color:var(--text-dim);">🎭 แตะเพื่อดูบทบาท</div>`;
    badgeVisible = false;
  }
}

function toggleRoleBadge() {
  updateRoleBadgeContent(!badgeVisible);
}

function hideRoleBadge() {
  const badge = $('rolePersistBadge');
  if(badge) badge.remove();
}

// ===== COUNTDOWN RING =====
const CIRC = 2 * Math.PI * 36;
function updateCountdownRing(val, max) {
  const el = $('countdownNum');
  if(el) el.textContent = val;
  const progress = $('cdProgress');
  if(progress) progress.style.strokeDashoffset = CIRC * (1 - val / max);
}

// ===== SCREEN 1: NAME =====
window.submitName = function() {
  const name = $('nameInput').value.trim();
  if(!name) { showToast('กรุณาใส่ชื่อก่อนนะ 😊'); return; }
  myName = name; myId = generateId();
  $('lobbyCreate').style.display = 'block';
  showScreen('lobbyScreen');
};

// ===== SCREEN 2: CREATE ROOM =====
window.createRoom = async function() {
  roomCode = generateRoomCode();
  isHost   = true;
  const maxP    = parseInt($('maxPlayersSelect').value);
  const rounds  = parseInt($('roundsSelect').value);
  roomRef = ref(db, 'rooms/' + roomCode);
  await set(roomRef, {
    host: myId, maxPlayers: maxP, totalRounds: rounds, status: 'waiting',
    players: { [myId]: { name: myName, id: myId } },
    createdAt: Date.now()
  });
  enterRoom(roomCode, maxP);
};

window.joinRoom = async function() {
  const code = $('roomCodeInput').value.trim();
  if(code.length !== 6) { showToast('รหัสห้องต้อง 6 หลักนะ!'); return; }
  const snap = await get(ref(db, 'rooms/' + code));
  if(!snap.exists())             { showToast('ไม่พบห้องนี้ 😢'); return; }
  const data = snap.val();
  if(data.status !== 'waiting')  { showToast('เกมเริ่มไปแล้ว!'); return; }
  const players = data.players || {};
  if(Object.keys(players).length >= data.maxPlayers) { showToast('ห้องเต็มแล้ว!'); return; }
  if(Object.values(players).map(p=>p.name).includes(myName)) { showToast('ชื่อนี้มีแล้วในห้อง!'); return; }
  roomCode = code; isHost = false;
  await update(ref(db, 'rooms/' + roomCode + '/players'), { [myId]: { name: myName, id: myId } });
  enterRoom(roomCode, data.maxPlayers);
};

// ===== ENTER ROOM =====
function enterRoom(code, maxP) {
  roomCode = code;
  $('displayRoomCode').textContent  = code;
  $('maxPlayersDisplay').textContent = maxP;
  roomRef = ref(db, 'rooms/' + roomCode);
  hideRoleBadge();

  if(roomListener) off(roomRef, 'value', roomListener);
  roomListener = onValue(roomRef, snap => {
    if(!snap.exists()) { showToast('ห้องถูกลบแล้ว'); showScreen('lobbyScreen'); return; }
    const data    = snap.val();
    const players = data.players || {};
    const count   = Object.keys(players).length;
    $('playerCountDisplay').textContent = count;
    $('maxPlayersDisplay').textContent  = data.maxPlayers;

    // Show rounds info
    const roundsInfo = $('roomRoundsInfo');
    if(roundsInfo) roundsInfo.textContent = `จำนวนรอบ: ${data.totalRounds||4} รอบ`;

    const list = $('roomPlayersList');
    list.innerHTML = '';
    Object.values(players).forEach(p => {
      const chip = document.createElement('div');
      chip.className = 'player-chip';
      chip.innerHTML = `<span class="dot"></span>${p.name}${p.id===data.host?' 👑':''}`;
      list.appendChild(chip);
    });

    // Host controls
    const startBtn    = $('startBtn');
    const forceBackBtn = $('forceBackBtn');
    if(forceBackBtn) forceBackBtn.style.display = isHost ? 'block' : 'none';

    if(isHost && count >= 3) {
      startBtn.disabled = false;
      $('waitingInfo').textContent = '✨ พร้อมเริ่มได้แล้ว!';
    } else {
      startBtn.disabled = true;
      $('waitingInfo').innerHTML = count < 3
        ? `รอผู้เล่นอีก ${3-count} คน<span class="waiting-dots"></span>`
        : `รอผู้เล่นเพิ่มเติม<span class="waiting-dots"></span>`;
    }

    if(data.status === 'role_reveal' && data.gameData) {
      off(roomRef, 'value', roomListener);
      roomListener = null;
      initGameData(data.gameData);
    }
  });
  showScreen('roomScreen');
}

window.copyCode = function() {
  navigator.clipboard.writeText(roomCode).then(() => showToast('📋 คัดลอกรหัสแล้ว!'));
};

window.leaveRoom = async function() {
  if(roomListener) off(roomRef, 'value', roomListener);
  await remove(ref(db, 'rooms/' + roomCode + '/players/' + myId));
  if(isHost) await remove(ref(db, 'rooms/' + roomCode));
  roomCode = ''; isHost = false; roomRef = null;
  showScreen('lobbyScreen');
};

// Force back (host emergency button)
window.forceBackToLobby = async function() {
  if(!isHost) return;
  pendingListeners.forEach(({ref:r,fn}) => off(r,'value',fn));
  pendingListeners = [];
  clearInterval(timerInterval);
  clearInterval(countdownInterval);
  hasConfirmedRole = false; allRolesConfirmed = false;
  myRole = ''; myWord = ''; myVote = ''; mySkipVote = null;
  hideRoleBadge();

  await remove(ref(db,'rooms/'+roomCode+'/chat'));
  await remove(ref(db,'rooms/'+roomCode+'/gameData'));
  await remove(ref(db,'rooms/'+roomCode+'/skipVotes'));
  await update(ref(db,'rooms/'+roomCode), { status:'waiting' });

  const snap = await get(ref(db,'rooms/'+roomCode));
  if(!snap.exists()) { showScreen('lobbyScreen'); return; }
  enterRoom(roomCode, snap.val().maxPlayers);
};

// ===== START GAME =====
window.startGame = async function() {
  const snap = await get(ref(db, 'rooms/' + roomCode));
  const data  = snap.val();
  const players = Object.values(data.players || {});
  if(players.length < 3) { showToast('ต้องมีอย่างน้อย 3 คน!'); return; }

  const word     = getRandom(WORDS);
  const shuffled = shuffle(players);
  const impIdx   = Math.floor(Math.random() * shuffled.length);
  const roles    = {};
  shuffled.forEach((p, i) => {
    roles[p.id] = { name: p.name, id: p.id, role: i===impIdx?'imposter':'word', order: i+1 };
  });

  await update(ref(db, 'rooms/' + roomCode), {
    status: 'role_reveal',
    gameData: {
      word, roles,
      playerOrder: shuffled.map(p => p.id),
      currentTurnIndex: 0, currentRound: 1,
      totalRounds: data.totalRounds || 4,
      phase: 'role_reveal', confirmedRoles: {}, votes: {}
    }
  });
};

// ===== INIT GAME DATA =====
function initGameData(gd) {
  const roleData = gd.roles[myId];
  myRole = roleData.role; myWord = gd.word;

  $('rolePlayerName').textContent = '👤 ' + myName;
  if(myRole === 'imposter') {
    $('roleBadge').textContent = '🔪 IMPOSTER';
    $('roleBadge').className   = 'role-badge imposter';
    $('roleWord').textContent  = '???';
    $('roleHint').textContent  = 'คุณไม่รู้คำ! สังเกตคำใบ้จากคนอื่นแล้วแกล้งทำเป็นรู้';
  } else {
    $('roleBadge').textContent = '✅ ทีม';
    $('roleBadge').className   = 'role-badge word';
    $('roleWord').textContent  = myWord;
    $('roleHint').textContent  = 'จำคำนี้ไว้! ใบ้โดยไม่พูดคำนี้ตรงๆ';
  }

  showScreen('roleScreen');
  listenForGameUpdates();
  startRoleCountdown();
}

// ===== ROLE COUNTDOWN =====
function startRoleCountdown() {
  let secs = 5;
  const cdProgress = $('cdProgress');
  if(cdProgress) { cdProgress.style.strokeDasharray = CIRC; cdProgress.style.strokeDashoffset = 0; }
  updateCountdownRing(secs, 5);
  clearInterval(countdownInterval);
  countdownInterval = setInterval(async () => {
    secs--;
    updateCountdownRing(secs, 5);
    if(secs <= 0) {
      clearInterval(countdownInterval);
      if(!hasConfirmedRole) {
        hasConfirmedRole = true;
        await update(ref(db,'rooms/'+roomCode+'/gameData/confirmedRoles'), { [myId]: true });
        const snap = await get(ref(db,'rooms/'+roomCode));
        const gd   = snap.val().gameData;
        if(Object.keys(gd.confirmedRoles||{}).length >= Object.keys(gd.roles).length && isHost) {
          await update(ref(db,'rooms/'+roomCode+'/gameData'), { phase:'chat', currentTurnIndex:0, currentRound:1 });
        }
      }
    }
  }, 1000);
}

// ===== LISTEN GAME UPDATES =====
function listenForGameUpdates() {
  const gRef = ref(db,'rooms/'+roomCode+'/gameData');
  const fn = onValue(gRef, async snap => {
    if(!snap.exists()) return;
    const gd = snap.val();
    if(gd.phase === 'chat' && !allRolesConfirmed) {
      allRolesConfirmed = true;
      off(gRef,'value',fn);
      startChatPhase(gd);
    } else if(gd.phase === 'role_reveal' && isHost && gd.confirmedRoles) {
      if(Object.keys(gd.confirmedRoles||{}).length >= Object.keys(gd.roles).length) {
        await update(ref(db,'rooms/'+roomCode+'/gameData'), { phase:'chat', currentTurnIndex:0, currentRound:1 });
      }
    } else if(gd.phase === 'skip_vote') {
      off(gRef,'value',fn);
      startSkipVotePhase(gd);
    } else if(gd.phase === 'vote') {
      off(gRef,'value',fn);
      startVotePhase(gd);
    } else if(gd.phase === 'result') {
      off(gRef,'value',fn);
      showResult(gd);
    }
  });
  pendingListeners.push({ ref: gRef, fn });
}

// ===== CHAT PHASE =====
function startChatPhase(gd) {
  showScreen('gameScreen');
  showRoleBadge();
  $('chatBox').innerHTML = '';
  addSystemMsg(`🎮 เกมเริ่มแล้ว! ${gd.totalRounds} รอบ แต่ละคนผลัดกันใบ้คำ 30 วินาที`);
  listenToChat();
  listenToTurnChanges();
}

function listenToChat() {
  const chatRef = ref(db,'rooms/'+roomCode+'/chat');
  const fn = onValue(chatRef, snap => {
    if(!snap.exists()) return;
    const box = $('chatBox');
    box.innerHTML = '';
    Object.values(snap.val()).sort((a,b)=>a.ts-b.ts).forEach(m => {
      if(m.system) { addSystemMsg(m.text); return; }
      const div = document.createElement('div');
      div.className = 'chat-msg';
      div.innerHTML = `<div class="sender">${m.sender}</div><div class="bubble">${m.text}</div>`;
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;
  });
  pendingListeners.push({ ref: chatRef, fn });
}

function listenToTurnChanges() {
  const gRef = ref(db,'rooms/'+roomCode+'/gameData');
  const fn = onValue(gRef, snap => {
    if(!snap.exists()) return;
    const gd = snap.val();
    if(gd.phase === 'skip_vote')        { off(gRef,'value',fn); startSkipVotePhase(gd); return; }
    if(gd.phase === 'vote')             { off(gRef,'value',fn); startVotePhase(gd); return; }
    if(gd.phase === 'result')           { off(gRef,'value',fn); showResult(gd); return; }
    if(gd.phase === 'pausing_before_vote') return; // waiting for host timeout
    if(gd.phase !== 'chat') return;
    updateTurnUI(gd);
  });
  pendingListeners.push({ ref: gRef, fn });
}

function updateTurnUI(gd) {
  const idx   = gd.currentTurnIndex;
  const order = gd.playerOrder;
  const roles = gd.roles;
  const curId = order[idx];

  $('roundDisplay').textContent      = gd.currentRound;
  $('totalRoundsDisplay').textContent = gd.totalRounds;
  $('currentPlayerName').textContent = roles[curId].name;
  $('turnNumberBadge').textContent   = roles[curId].order;

  const orderList = $('playerOrderList');
  orderList.innerHTML = '';
  order.forEach((pid, i) => {
    const chip = document.createElement('div');
    chip.className = 'order-chip' + (i===idx?' active':'');
    chip.innerHTML = `<span class="num">${roles[pid].order}</span>${roles[pid].name}`;
    orderList.appendChild(chip);
  });

  const isMyTurn = curId === myId;
  $('inputRow').style.display      = isMyTurn ? 'flex' : 'none';
  $('waitingBanner').style.display = isMyTurn ? 'none' : 'block';
  $('waitingForName').textContent  = roles[curId].name;

  if(isMyTurn) { startGameTimer(); $('chatInput').focus(); }
  else {
    clearInterval(timerInterval);
    $('timerDisplay').textContent = '';
    $('timerBar').style.width = '100%';
    $('timerBar').classList.remove('urgent');
    $('timerDisplay').classList.remove('urgent');
  }
}

function startGameTimer() {
  clearInterval(timerInterval);
  timerSeconds = 30;
  const bar = $('timerBar');
  bar.style.width = '100%';
  bar.classList.remove('urgent');
  $('timerDisplay').textContent = '⏱ 30';
  $('timerDisplay').classList.remove('urgent');

  timerInterval = setInterval(async () => {
    timerSeconds--;
    bar.style.width = (timerSeconds/30*100)+'%';
    $('timerDisplay').textContent = `⏱ ${timerSeconds}`;
    if(timerSeconds <= 10) { bar.classList.add('urgent'); $('timerDisplay').classList.add('urgent'); }
    if(timerSeconds <= 0) {
      clearInterval(timerInterval);
      await push(ref(db,'rooms/'+roomCode+'/chat'), { sender:myName, text:'[หมดเวลา ⏰]', ts:Date.now(), system:false });
      await advanceTurn();
    }
  }, 1000);
}

window.sendChat = async function() {
  const input = $('chatInput');
  const text  = input.value.trim();
  if(!text) return;
  input.value = '';
  clearInterval(timerInterval);
  await push(ref(db,'rooms/'+roomCode+'/chat'), { sender:myName, text, ts:Date.now(), system:false });
  await advanceTurn();
};

async function advanceTurn() {
  const snap = await get(ref(db,'rooms/'+roomCode+'/gameData'));
  const gd   = snap.val();
  let idx   = gd.currentTurnIndex;
  let round = gd.currentRound;
  idx++;

  const isEndOfRound = idx >= gd.playerOrder.length;
  if(isEndOfRound) { idx = 0; round++; }

  const isLastRoundDone = round > gd.totalRounds;

  if(isLastRoundDone) {
    // All rounds done — pause 5s then go to vote
    await push(ref(db,'rooms/'+roomCode+'/chat'), {
      sender:'', text:`✅ ครบ ${gd.totalRounds} รอบแล้ว! กำลังไปโหวตใน 5 วินาที...`, ts:Date.now(), system:true
    });
    await update(ref(db,'rooms/'+roomCode+'/gameData'), { phase:'pausing_before_vote' });
    if(isHost) {
      setTimeout(async () => {
        await update(ref(db,'rooms/'+roomCode+'/gameData'), { phase:'vote' });
      }, 5000);
    }
  } else if(isEndOfRound) {
    // End of a round (not the last) — offer skip vote
    await push(ref(db,'rooms/'+roomCode+'/chat'), {
      sender:'', text:`🔄 จบรอบที่ ${round-1}! จะข้ามไปโหวต Imposter เลยไหม?`, ts:Date.now(), system:true
    });
    await remove(ref(db,'rooms/'+roomCode+'/skipVotes'));
    await update(ref(db,'rooms/'+roomCode+'/gameData'), {
      currentTurnIndex: idx, currentRound: round, phase:'skip_vote'
    });
  } else {
    // Mid-round: just advance turn index
    await update(ref(db,'rooms/'+roomCode+'/gameData'), { currentTurnIndex:idx, currentRound:round });
  }
}

function addSystemMsg(text) {
  const box = $('chatBox');
  const div = document.createElement('div');
  div.className = 'chat-msg system';
  div.innerHTML = `<div class="bubble">${text}</div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

// ===== SKIP VOTE PHASE =====
let skipTimerInterval = null;
let skipVoteResolved = false;

function startSkipVotePhase(gd) {
  clearInterval(timerInterval);
  clearInterval(skipTimerInterval);
  showScreen('skipVoteScreen');
  mySkipVote = null;
  skipVoteResolved = false;

  const totalPlayers = Object.keys(gd.roles).length;
  $('skipVoteRound').textContent = gd.currentRound - 1;
  $('skipVoteInfo').textContent  = `ตอบแล้ว 0/${totalPlayers} คน | ไม่ข้าม: 0 คน`;
  $('skipYesBtn').disabled  = false;
  $('skipNoBtn').disabled   = false;
  $('skipYesBtn').textContent = '⚡ ข้ามเลย!';
  $('skipNoBtn').textContent  = '▶ เล่นต่อ';
  $('skipTimerNum').textContent = '20';

  // Countdown 20s — auto-vote yes if timeout
  let secs = 20;
  skipTimerInterval = setInterval(() => {
    secs--;
    $('skipTimerNum').textContent = secs;
    if(secs <= 0) {
      clearInterval(skipTimerInterval);
      if(mySkipVote === null) castSkipVote('yes');
    }
  }, 1000);

  // Listen to skipVotes node directly — updates whenever anyone votes
  const svRef = ref(db,'rooms/'+roomCode+'/skipVotes');
  const svfn = onValue(svRef, async snap => {
    const votes   = snap.val() || {};
    const noCount = Object.values(votes).filter(v=>v==='no').length;
    const total   = Object.keys(votes).length;
    $('skipVoteInfo').textContent = `ตอบแล้ว ${total}/${totalPlayers} คน | ไม่ข้าม: ${noCount} คน`;

    // Once all voted, host resolves immediately (no need to wait for timer)
    if(total >= totalPlayers && isHost && !skipVoteResolved) {
      skipVoteResolved = true;
      clearInterval(skipTimerInterval);
      off(svRef,'value',svfn);
      await resolveSkipVote(gd, votes, noCount);
    }
  });
  pendingListeners.push({ ref: svRef, fn: svfn });

  // Also listen for phase change (triggered by host) for non-host players
  const gRef = ref(db,'rooms/'+roomCode+'/gameData');
  const gfn = onValue(gRef, snap => {
    if(!snap.exists()) return;
    const g = snap.val();
    if(g.phase === 'chat' && !skipVoteResolved) {
      skipVoteResolved = true;
      clearInterval(skipTimerInterval);
      off(gRef,'value',gfn);
      off(svRef,'value',svfn);
      startChatPhaseResumed(g);
    } else if(g.phase === 'vote' && !skipVoteResolved) {
      skipVoteResolved = true;
      clearInterval(skipTimerInterval);
      off(gRef,'value',gfn);
      off(svRef,'value',svfn);
      startVotePhase(g);
    }
  });
  pendingListeners.push({ ref: gRef, fn: gfn });
}

function startChatPhaseResumed(gd) {
  showScreen('gameScreen');
  listenToChat();
  listenToTurnChanges();
  updateTurnUI(gd);
}

async function resolveSkipVote(gd, votes, noCount) {
  const skip = noCount < 2;
  if(skip) {
    await push(ref(db,'rooms/'+roomCode+'/chat'), {
      sender:'', text:'⚡ โหวตข้าม! ไปโหวต Imposter เลย!', ts:Date.now(), system:true
    });
    await update(ref(db,'rooms/'+roomCode+'/gameData'), { phase:'vote' });
  } else {
    await push(ref(db,'rooms/'+roomCode+'/chat'), {
      sender:'', text:`▶ เล่นต่อ! เริ่มรอบที่ ${gd.currentRound}`, ts:Date.now(), system:true
    });
    await update(ref(db,'rooms/'+roomCode+'/gameData'), { phase:'chat' });
  }
}

window.castSkipVote = async function(choice) {
  if(mySkipVote !== null) return;
  mySkipVote = choice;
  $('skipYesBtn').disabled = true;
  $('skipNoBtn').disabled  = true;
  $('skipYesBtn').textContent = choice==='yes' ? '✅ ข้ามเลย!' : '⚡ ข้ามเลย!';
  $('skipNoBtn').textContent  = choice==='no'  ? '✅ เล่นต่อ' : '▶ เล่นต่อ';
  // Write to Firebase — svfn listener will handle the rest
  await update(ref(db,'rooms/'+roomCode+'/skipVotes'), { [myId]: choice });
};

// ===== VOTE PHASE =====
function startVotePhase(gd) {
  clearInterval(timerInterval);
  showScreen('voteScreen');
  myVote = '';
  const roles = gd.roles;
  const list  = $('voteList');
  list.innerHTML = '';

  Object.entries(roles).forEach(([pid, p]) => {
    if(pid === myId) return;
    const card = document.createElement('div');
    card.className = 'vote-card';
    card.id        = 'vcard_' + pid;
    card.innerHTML = `<span>🎭 ${p.name}</span><span class="vote-count" id="vc_${pid}">0 โหวต</span>`;
    card.onclick   = () => selectVote(pid);
    list.appendChild(card);
  });

  $('confirmVoteBtn').style.display = 'block';
  $('confirmVoteBtn').disabled      = true;
  $('voteWaitInfo').textContent     = '';

  const vRef = ref(db,'rooms/'+roomCode+'/gameData/votes');
  const fn = onValue(vRef, snap => {
    const votes  = snap.val() || {};
    const counts = {};
    Object.values(votes).forEach(v => { counts[v]=(counts[v]||0)+1; });
    Object.entries(roles).forEach(([pid]) => {
      const el = $('vc_'+pid);
      if(el) el.textContent = (counts[pid]||0)+' โหวต';
    });
    const total = Object.keys(votes).length;
    const totalP = Object.keys(roles).length;
    $('voteWaitInfo').textContent = `โหวตแล้ว ${total}/${totalP} คน`;
    if(total >= totalP && isHost) {
      off(vRef,'value',fn);
      calculateResult(votes, gd);
    }
  });
  pendingListeners.push({ ref: vRef, fn });
}

function selectVote(pid) {
  myVote = pid;
  document.querySelectorAll('.vote-card').forEach(c => c.classList.remove('selected'));
  $('vcard_'+pid)?.classList.add('selected');
  $('confirmVoteBtn').disabled = false;
}

window.confirmVote = async function() {
  if(!myVote) return;
  $('confirmVoteBtn').disabled    = true;
  $('confirmVoteBtn').textContent = '✅ โหวตแล้ว!';
  await update(ref(db,'rooms/'+roomCode+'/gameData/votes'), { [myId]: myVote });
};

async function calculateResult(votes, gd) {
  const counts   = {};
  Object.values(votes).forEach(v => { counts[v]=(counts[v]||0)+1; });
  const maxVotes = Math.max(...Object.values(counts));
  const topVoted = Object.entries(counts).filter(([,v])=>v===maxVotes).map(([k])=>k);
  const impEntry = Object.entries(gd.roles).find(([,r])=>r.role==='imposter');
  const outcome  = topVoted.length>1 ? 'tie'
                 : topVoted[0]===impEntry[0] ? 'imposter_lose' : 'imposter_win';
  await update(ref(db,'rooms/'+roomCode+'/gameData'), {
    phase:'result', outcome,
    imposterId: impEntry[0], imposterName: impEntry[1].name
  });
}

// ===== RESULT =====
function showResult(gd) {
  hideRoleBadge();
  showScreen('resultScreen');
  $('revealWord').textContent        = gd.word;
  $('imposterNameReveal').textContent = gd.imposterName;
  const hostBackBtn = $('hostBackBtn');
  if(hostBackBtn) hostBackBtn.style.display = isHost ? 'block' : 'none';
  const waitInfo = $('resultWaitInfo');
  if(waitInfo) waitInfo.style.display = isHost ? 'none' : 'block';

  if(gd.outcome === 'tie') {
    $('resultEmoji').textContent = '🤝';
    $('resultTitle').textContent = 'เสมอ!';
    $('resultTitle').className   = 'result-title tie';
    $('resultSub').textContent   = 'โหวตเสมอกัน — ไม่มีผู้ชนะในรอบนี้';
  } else if(gd.outcome === 'imposter_lose') {
    $('resultEmoji').textContent = '🎉';
    $('resultTitle').textContent = 'IMPOSTER LOSE!';
    $('resultTitle').className   = 'result-title lose';
    $('resultSub').textContent   = 'ทีมจับ Imposter ได้สำเร็จ!';
    spawnConfetti();
  } else {
    $('resultEmoji').textContent = '😈';
    $('resultTitle').textContent = 'IMPOSTER WIN!';
    $('resultTitle').className   = 'result-title win';
    $('resultSub').textContent   = 'Imposter หลอกทุกคนได้สำเร็จ!';
  }
}

// ===== BACK TO ROOM =====
window.backToRoom = async function() {
  pendingListeners.forEach(({ref:r,fn}) => off(r,'value',fn));
  pendingListeners = [];
  hasConfirmedRole = false; allRolesConfirmed = false;
  myRole = ''; myWord = ''; myVote = ''; mySkipVote = null;
  clearInterval(timerInterval); clearInterval(countdownInterval);
  hideRoleBadge();

  if(isHost) {
    await remove(ref(db,'rooms/'+roomCode+'/chat'));
    await remove(ref(db,'rooms/'+roomCode+'/gameData'));
    await remove(ref(db,'rooms/'+roomCode+'/skipVotes'));
    await update(ref(db,'rooms/'+roomCode), { status:'waiting' });
  }

  const snap = await get(ref(db,'rooms/'+roomCode));
  if(!snap.exists()) { showScreen('lobbyScreen'); return; }
  enterRoom(roomCode, snap.val().maxPlayers);
};
