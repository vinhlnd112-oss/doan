import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  X,
  ChevronDown,
  ChevronUp,
  Search,
  Mail,
} from "lucide-react";

// -- Dữ liệu mẫu 8 sản phẩm nước hoa --
const PRODUCTS = [
  {
    id: 1,
    name: "Nước Hoa Dior Sauvage",
    category: "Nam",
    price: 2300000,
    rating: 4.7,
    description:
      "Nước hoa Dior Sauvage mang hương thơm nam tính, tươi mát và cuốn hút.",
    image:
      "https://cdn.pixabay.com/photo/2017/06/09/20/20/perfume-2385809_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
  {
    id: 2,
    name: "Chanel Coco Mademoiselle",
    category: "Nữ",
    price: 3500000,
    rating: 4.9,
    description:
      "Hương thơm ngọt ngào, quyến rũ đặc trưng dành cho phái đẹp.",
    image:
      "https://cdn.pixabay.com/photo/2016/04/16/10/42/chanel-1336071_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
  {
    id: 3,
    name: "Nước Hoa Versace Eros",
    category: "Nam",
    price: 2100000,
    rating: 4.5,
    description: "Hương thơm tươi mát, hiện đại và lôi cuốn.",
    image:
      "https://cdn.pixabay.com/photo/2015/05/15/14/35/perfume-768752_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
  {
    id: 4,
    name: "Nước Hoa Gucci Bloom",
    category: "Nữ",
    price: 2800000,
    rating: 4.6,
    description:
      "Hương thơm hoa cỏ thanh lịch, ngọt ngào dành cho nữ giới.",
    image:
      "https://cdn.pixabay.com/photo/2019/07/11/17/21/perfume-4327354_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
  {
    id: 5,
    name: "Nước Hoa Tom Ford Noir",
    category: "Nam",
    price: 3600000,
    rating: 4.8,
    description:
      "Hương thơm bí ẩn, sâu lắng dành cho quý ông phong cách.",
    image:
      "https://cdn.pixabay.com/photo/2016/11/23/14/21/perfume-1853996_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
  {
    id: 6,
    name: "Nước Hoa Lancôme La Vie",
    category: "Nữ",
    price: 3200000,
    rating: 4.7,
    description:
      "Hương thơm tươi sáng, ngọt ngào tràn đầy sức sống.",
    image:
      "https://cdn.pixabay.com/photo/2020/01/03/16/13/perfume-4732865_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
  {
    id: 7,
    name: "Nước Hoa Bleu de Chanel",
    category: "Nam",
    price: 3000000,
    rating: 4.9,
    description:
      "Phong cách hiện đại, mạnh mẽ và sang trọng.",
    image:
      "https://cdn.pixabay.com/photo/2014/04/05/11/39/perfume-314995_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
  {
    id: 8,
    name: "Nước Hoa Marc Jacobs Daisy",
    category: "Nữ",
    price: 2700000,
    rating: 4.6,
    description:
      "Hương thơm trẻ trung, nhẹ nhàng đầy nữ tính.",
    image:
      "https://cdn.pixabay.com/photo/2016/11/14/17/39/perfume-1822635_1280.jpg",
    variants: [
      { size: "50ml" },
      { size: "100ml" },
    ],
  },
];

// -- Chức năng định dạng tiền VNĐ --
const formatPrice = (price) =>
  price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

// -- Component Header cố định top --
function Header({
  searchTerm,
  setSearchTerm,
  categories,
  selectedCategory,
  setSelectedCategory,
  cartItems,
  toggleCart,
}) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-3 md:p-5">
        {/* Logo */}
        <div className="text-2xl font-bold text-emerald-800 cursor-pointer select-none">
          PerfumeStore
        </div>

        {/* Thanh tìm kiếm */}
        <div className="flex items-center border rounded-lg overflow-hidden w-1/2 max-w-md bg-gray-100">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm sản phẩm..."
            className="px-3 py-2 flex-grow bg-transparent focus:outline-none"
          />
          <button className="p-2 text-emerald-700">
            <Search size={20} />
          </button>
        </div>

        {/* Bộ lọc danh mục */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border rounded-lg px-3 py-2 text-emerald-800 focus:outline-none"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Giỏ hàng */}
        <button
          onClick={toggleCart}
          className="relative text-emerald-800 hover:text-emerald-900 transition-colors"
          aria-label="Giỏ hàng"
        >
          <ShoppingCart size={28} />
          {cartItems.length > 0 && (
            <span className="absolute -top-1 -right-2 bg-emerald-800 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-semibold">
              {cartItems.reduce((a, c) => a + c.quantity, 0)}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

// -- Hero banner với nút CTA cuộn xuống sản phẩm nổi bật --
function Hero({ onBuyClick }) {
  return (
    <section className="pt-20 bg-white text-center px-5 md:px-0 max-w-7xl mx-auto">
      <h1 className="text-4xl md:text-6xl font-extrabold text-emerald-900 mb-4">
        Khám Phá Bộ Sưu Tập Nước Hoa Cao Cấp
      </h1>
      <p className="text-gray-600 mb-8 max-w-xl mx-auto">
        Hương thơm tinh tế giúp bạn tự tin tỏa sáng mọi nơi, mọi lúc.
      </p>
      <button
        onClick={onBuyClick}
        className="bg-emerald-800 text-white px-6 py-3 rounded-md shadow hover:bg-emerald-900 transition"
      >
        Mua ngay
      </button>
    </section>
  );
}

// -- Card hiển thị sản phẩm trong danh sách --
function ProductCard({ product, onViewDetail, onAddToCart }) {
  return (
    <div className="border rounded-lg p-4 flex flex-col hover:shadow-lg transition-shadow">
      <img
        src={product.image}
        alt={product.name}
        className="aspect-square object-cover rounded-md mb-3"
      />
      <h3 className="font-semibold text-lg mb-1 text-emerald-900">
        {product.name}
      </h3>
      <p className="text-emerald-700 font-bold mb-1">{formatPrice(product.price)}</p>
      <p className="text-yellow-500 mb-2">
        {"⭐".repeat(Math.floor(product.rating))}{" "}
        <span className="text-gray-500 text-sm">({product.rating.toFixed(1)})</span>
      </p>
      <div className="mt-auto flex gap-2">
        <button
          onClick={() => onViewDetail(product)}
          className="flex-grow border border-emerald-800 text-emerald-800 px-3 py-1 rounded hover:bg-emerald-100 transition"
        >
          Xem chi tiết
        </button>
        <button
          onClick={() => onAddToCart(product)}
          className="flex-grow bg-emerald-800 text-white px-3 py-1 rounded hover:bg-emerald-900 transition"
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}

// -- Danh sách sản phẩm kèm lọc + sort --
function ProductList({
  products,
  onViewDetail,
  onAddToCart,
  sortOrder,
  setSortOrder,
  selectedCategory,
  setSelectedCategory,
}) {
  // Các lựa chọn sắp xếp
  return (
    <section className="max-w-7xl mx-auto p-5">
      {/* Thanh điều khiển lọc và sort */}
      <div className="flex justify-between flex-col md:flex-row mb-6 gap-3">
        {/* Lọc theo danh mục được ở Header nên phần này có thể dùng để chọn lại hoặc thay thế */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border rounded-lg px-3 py-2 text-emerald-800 focus:outline-none self-start md:self-auto"
        >
          <option value="">Tất cả danh mục</option>
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
        </select>

        {/* Sắp xếp */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border rounded-lg px-3 py-2 text-emerald-800 focus:outline-none self-start md:self-auto"
        >
          <option value="">Sắp xếp</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
          <option value="rating-desc">Phổ biến (đánh giá) giảm dần</option>
        </select>
      </div>

      {/* Lưới sản phẩm */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onViewDetail={onViewDetail}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

// -- Modal hiển thị chi tiết sản phẩm --
function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0]?.size || ""
  );
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const addToCart = () => {
    onAddToCart({ ...product, variant: selectedVariant, quantity });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-60 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-full overflow-y-auto p-6 relative shadow-lg">
        <button
          aria-label="Đóng"
          onClick={onClose}
          className="absolute top-3 right-3 hover:text-emerald-800 transition"
        >
          <X size={24} />
        </button>
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-lg object-cover max-w-xs w-full"
          />
          <div className="flex-grow">
            <h2 className="text-3xl font-bold text-emerald-900 mb-2">
              {product.name}
            </h2>
            <p className="text-emerald-700 font-bold text-xl mb-3">
              {formatPrice(product.price)}
            </p>
            <p className="mb-4 text-gray-700">{product.description}</p>

            {/* Chọn phân loại */}
            <div className="mb-4">
              <label className="font-semibold text-emerald-800 mb-1 block">
                Chọn dung tích:
              </label>
              <select
                value={selectedVariant}
                onChange={(e) => setSelectedVariant(e.target.value)}
                className="border rounded-lg px-3 py-2 w-full max-w-xs"
              >
                {product.variants.map((v) => (
                  <option key={v.size} value={v.size}>
                    {v.size}
                  </option>
                ))}
              </select>
            </div>

            {/* Số lượng */}
            <div className="mb-4 flex items-center gap-3">
              <label className="font-semibold text-emerald-800">Số lượng:</label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, +e.target.value))}
                className="border rounded-lg w-20 px-3 py-1"
              />
            </div>

            <button
              onClick={addToCart}
              className="bg-emerald-800 text-white px-6 py-2 rounded shadow hover:bg-emerald-900 transition"
            >
              Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// -- Drawer giỏ hàng mở từ bên phải --
function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  updateQuantity,
  removeItem,
  onCheckout,
}) {
  const shippingFee = 30000;

  // Tổng tiền tạm tính
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const total = subtotal + (cartItems.length > 0 ? shippingFee : 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-70 flex">
      {/* Nền mờ phía sau */}
      <div
        className="fixed inset-0 bg-black bg-opacity-40"
        onClick={onClose}
      ></div>

      {/* Khu vực giỏ */}
      <div className="ml-auto bg-white w-full max-w-md p-5 flex flex-col max-h-screen overflow-y-auto relative shadow-lg">
        <button
          aria-label="Đóng giỏ hàng"
          onClick={onClose}
          className="absolute top-4 right-4 text-emerald-800 hover:text-emerald-900 transition"
        >
          <X size={28} />
        </button>
        <h2 className="text-2xl font-bold text-emerald-900 mb-6">Giỏ hàng của bạn</h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">Giỏ hàng trống.</p>
        ) : (
          <>
            <ul className="flex-grow overflow-auto space-y-4">
              {cartItems.map((item) => (
                <li
                  key={`${item.id}-${item.variant}`}
                  className="flex gap-4 items-center border-b pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-emerald-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Dung tích: {item.variant}
                    </p>
                    <p className="font-bold text-emerald-800">
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.variant, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="px-2 py-1 border rounded hover:bg-emerald-100 transition disabled:opacity-50 cursor-pointer"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.variant, item.quantity + 1)
                        }
                        className="px-2 py-1 border rounded hover:bg-emerald-100 transition cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id, item.variant)}
                        className="ml-auto text-red-600 hover:text-red-800 transition"
                        aria-label="Xóa sản phẩm"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Tổng tiền */}
            <div className="mt-6 border-t pt-4">
              <div className="flex justify-between mb-2">
                <span>Tạm tính:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Phí vận chuyển:</span>
                <span>{cartItems.length > 0 ? formatPrice(shippingFee) : formatPrice(0)}</span>
              </div>
              <div className="flex justify-between font-bold text-emerald-900 text-lg">
                <span>Tổng cộng:</span>
                <span>{formatPrice(total)}</span>
              </div>

              {/* Form đặt hàng giả lập */}
              <CheckoutForm onCheckout={onCheckout} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// -- Form đặt hàng giả lập phía trong giỏ --
function CheckoutForm({ onCheckout }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      alert("Vui lòng điền đầy đủ thông tin.");
      return;
    }
    setSuccessMsg(`Cảm ơn ${name}, đơn hàng của bạn đã được ghi nhận!`);
    onCheckout();
    setName("");
    setPhone("");
    setAddress("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      <h3 className="text-emerald-800 font-semibold">Thông tin đặt hàng</h3>
      <input
        type="text"
        placeholder="Họ và tên"
        className="border rounded px-3 py-2 w-full"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="tel"
        placeholder="Số điện thoại"
        className="border rounded px-3 py-2 w-full"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        type="text"
        placeholder="Địa chỉ nhận hàng"
        className="border rounded px-3 py-2 w-full"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button
        type="submit"
        className="bg-emerald-800 text-white px-4 py-2 rounded w-full hover:bg-emerald-900 transition"
      >
        Thanh toán
      </button>

      {successMsg && (
        <p className="mt-3 text-green-700 font-semibold">{successMsg}</p>
      )}
    </form>
  );
}

// -- Footer --
function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-16 py-10">
      <div className="max-w-7xl mx-auto px-5 md:flex md:justify-between md:items-center">
        <div className="mb-6 md:mb-0">
          <h3 className="font-bold text-emerald-900 mb-2">PerfumeStore</h3>
          <p>Số 123, Đường XYZ, Quận 1, TP. Hồ Chí Minh</p>
          <p>Email: info@perfumestore.vn | Hotline: 0909 123 456</p>
          <p className="mt-2 text-sm text-gray-500">
            © 2026 PerfumeStore. All rights reserved.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-emerald-800 mb-3">Chính sách</h4>
          <ul className="space-y-1 text-gray-700">
            <li>Đổi trả trong 7 ngày</li>
            <li>Chính sách bảo mật</li>
            <li>Giao hành miễn phí đơn từ 1.000.000đ</li>
          </ul>
        </div>
        <div className="mt-6 md:mt-0 max-w-xs">
          <h4 className="font-semibold text-emerald-800 mb-3 flex items-center gap-2">
            <Mail size={20} /> Đăng ký nhận bản tin
          </h4>
          <form className="flex">
            <input
              type="email"
              placeholder="Email của bạn"
              className="border rounded-l-md px-3 py-2 flex-grow focus:outline-none"
              required
            />
            <button
              type="submit"
              className="bg-emerald-800 text-white px-4 rounded-r-md hover:bg-emerald-900 transition"
            >
              Đăng ký
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

// -- Component chính App --
export default function App() {
  const categories = ["Nam", "Nữ"];
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [products, setProducts] = useState(PRODUCTS);

  // Chi tiết sản phẩm modal
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Giỏ hàng state: mảng {id, variant, quantity, name, price, image}
  const [cartItems, setCartItems] = useState([]);

  // Cart drawer mở hay đóng
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Lọc sản phẩm dựa trên search và category
  useEffect(() => {
    let filtered = PRODUCTS;

    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Sắp xếp
    if (sortOrder === "price-asc") {
      filtered = filtered.slice().sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      filtered = filtered.slice().sort((a, b) => b.price - a.price);
    } else if (sortOrder === "rating-desc") {
      filtered = filtered.slice().sort((a, b) => b.rating - a.rating);
    }

    setProducts(filtered);
  }, [searchTerm, selectedCategory, sortOrder]);

  // Thêm sản phẩm vào giỏ hàng
  const handleAddToCart = (product) => {
    const key = `${product.id}-${product.variant}`;
    const existIndex = cartItems.findIndex(
      (item) => item.id === product.id && item.variant === product.variant
    );
    if (existIndex >= 0) {
      // Nếu đã có, cộng dồn số lượng
      const newCart = [...cartItems];
      newCart[existIndex].quantity += product.quantity || 1;
      setCartItems(newCart);
    } else {
      setCartItems([
        ...cartItems,
        {
          id: product.id,
          variant: product.variant,
          quantity: product.quantity || 1,
          name: product.name,
          price: product.price,
          image: product.image,
        },
      ]);
    }
  };

  // Cập nhật số lượng sản phẩm trong giỏ
  const updateQuantity = (id, variant, quantity) => {
    if (quantity < 1) return;
    setCartItems((items) =>
      items.map((it) =>
        it.id === id && it.variant === variant ? { ...it, quantity } : it
      )
    );
  };

  // Xóa sản phẩm ra khỏi giỏ
  const removeItem = (id, variant) => {
    setCartItems((items) =>
      items.filter((it) => !(it.id === id && it.variant === variant))
    );
  };

  // Đóng modal chi tiết
  const closeModal = () => setSelectedProduct(null);

  // Mở/đóng giỏ hàng
  const toggleCart = () => setIsCartOpen(!isCartOpen);

  // Xử lý đặt hàng thành công
  const handleCheckout = () => {
    setCartItems([]);
    setIsCartOpen(false);
  };

  // Cuộn xuống danh sách sản phẩm khi click "Mua ngay"
  const scrollToProducts = () => {
    const el = document.getElementById("product-list");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartItems={cartItems}
        toggleCart={toggleCart}
      />
      <main className="flex-grow pt-16">
        <Hero onBuyClick={scrollToProducts} />
        <div id="product-list">
          <ProductList
            products={products}
            onViewDetail={setSelectedProduct}
            onAddToCart={handleAddToCart}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={closeModal}
            onAddToCart={handleAddToCart}
          />
        )}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={toggleCart}
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
          onCheckout={handleCheckout}
        />
      </main>
      <Footer />
    </div>
  );
}
