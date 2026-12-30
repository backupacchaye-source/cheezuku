// GANTI nomor ini dengan nomor WhatsApp admin, gunakan format internasional tanpa tanda +.
// Contoh Indonesia: 6281234567890
const ADMIN_WHATSAPP = "6281234567890";
const PRODUCT = { id: "chikuwa", name: "Chikuwa Cheese", price: 10000, detail: "1 box · isi 4 pcs" };
let quantity = 0;
const $ = (id) => document.getElementById(id);
const rupiah = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
function renderCart(){
  $("cartCount").textContent = quantity;
  $("subtotal").textContent = rupiah(quantity * PRODUCT.price);
  $("cartItems").innerHTML = quantity ? `<div class="cart-row"><img class="cart-thumb" src="assets/chikuwa-cheese.jpg" alt=""><div class="cart-product"><strong>${PRODUCT.name}</strong><small>${PRODUCT.detail}<br>${rupiah(PRODUCT.price)} / box</small></div><div class="quantity"><button aria-label="Kurangi" id="minus">−</button><b>${quantity}</b><button aria-label="Tambah" id="plus">+</button></div></div>` : `<div class="empty-cart">Your cart is waiting for cheesy goodness 🧀</div>`;
  if(quantity){$("minus").onclick=()=>{quantity=Math.max(0,quantity-1);renderCart()};$("plus").onclick=()=>{quantity++;renderCart()}}
}
function showCart(){ $("overlay").classList.add("show");$("cartDrawer").classList.add("show");$("cartDrawer").setAttribute("aria-hidden","false"); }
function hideCart(){ $("overlay").classList.remove("show");$("cartDrawer").classList.remove("show");$("cartDrawer").setAttribute("aria-hidden","true"); }
$("addProduct").onclick=()=>{quantity++;renderCart();showCart()};
$("openCart").onclick=showCart;$("closeCart").onclick=hideCart;$("overlay").onclick=()=>{hideCart();$("checkoutModal").classList.remove("show")};
$("checkout").onclick=()=>{if(!quantity){return}hideCart();$("overlay").classList.add("show");$("checkoutModal").classList.add("show");$("checkoutModal").setAttribute("aria-hidden","false")};
$("closeModal").onclick=()=>{$("checkoutModal").classList.remove("show");$("overlay").classList.remove("show")};
$("sendOrder").onclick=()=>{
  const name=$("customerName").value.trim();const note=$("customerNote").value.trim();
  if(!name){alert("Isi nama kamu dulu, ya!");$("customerName").focus();return}
  if(ADMIN_WHATSAPP==="6281234567890"){alert("Sebelum menerima pesanan, admin perlu mengganti nomor WhatsApp contoh di file script.js dengan nomor WhatsApp bisnis Cheezuku.");return}
  const total=quantity*PRODUCT.price;
  const message=`Halo Cheezuku! Aku mau pesan ya 🧀\n\nNama: ${name}\nPesanan: ${PRODUCT.name}\nJumlah: ${quantity} box (${quantity*4} pcs)\nHarga: ${rupiah(PRODUCT.price)} x ${quantity}\nTotal: ${rupiah(total)}\nSaus: Gratis\nCatatan/alamat: ${note||"-"}\n\nMohon konfirmasi pesananku. Terima kasih!`;
  window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener");
};
renderCart();
