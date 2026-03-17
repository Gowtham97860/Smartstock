package com.smartstock;

import com.razorpay.RazorpayClient;
import jakarta.persistence.*;
import jakarta.transaction.Transactional;
import lombok.*;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import jakarta.annotation.PostConstruct;
import java.util.TimeZone;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@SpringBootApplication
@EnableScheduling
public class SmartStockAppApplication {
    public static void main(String[] args) {
        SpringApplication.run(SmartStockAppApplication.class, args);
    }

    @PostConstruct
    public void init() {
        TimeZone.setDefault(TimeZone.getTimeZone("Asia/Kolkata"));
    }

    @Bean
    CommandLineRunner initData(ProductRepository productRepo, CouponRepository couponRepo, UserRepository userRepo) {
        return args -> {
            User admin = userRepo.findByPhone("9786060994").orElse(new User(null, "9786060994", "Admin", "admin@smartstock.com", "ADMIN"));
            admin.setRole("ADMIN");
            if (admin.getName() == null) admin.setName("Admin");
            userRepo.save(admin);
            if (productRepo.count() == 0) {
                productRepo.saveAll(List.of(
                        new Product(null, "Amul Taaza Milk (1L)", new BigDecimal("68.00"), 50, "Dairy, Bread & Eggs", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/ce70d80f-bb6d-4aea-b1b2-eba9b30bf0ac.png", false),
                        new Product(null, "Fresh Banana (6 pcs)", new BigDecimal("45.00"), 8, "Fruits & Vegetables", "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400", true),
                        new Product(null, "Lay's Magic Masala", new BigDecimal("20.00"), 100, "Snacks & Munchies", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1770983285601-137.png", false),
                        new Product(null, "Coca Cola (750ml)", new BigDecimal("45.00"), 4, "Cold Drinks & Juices", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/8eb49987-07df-4853-9dc4-ac823733603f.jpg", false),
                        new Product(null, "Britannia Bread", new BigDecimal("40.00"), 15, "Dairy, Bread & Eggs", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/19c57f7d-3960-43b8-9ac2-9cc9eaee229b.png", false),
                        new Product(null, "Eggs (Pack of 6)", new BigDecimal("54.00"), 20, "Dairy, Bread & Eggs", "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400", false),
                        new Product(null, "Red Onion (1kg)", new BigDecimal("35.00"), 3, "Fruits & Vegetables", "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400", true),
                        new Product(null, "Nescafe Coffee", new BigDecimal("175.00"), 25, "Cold Drinks & Juices", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/e9e189ea-fc9c-4b13-af7f-5563589f8daf.png", false),
                        new Product(null, "Alphonso Mango (2pc)", new BigDecimal("299.00"), 5, "Fruits & Vegetables", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/91151f42-b481-402d-b087-b5047a677355.png", true),
                        new Product(null, "Maggi Noodles (Pack 4)", new BigDecimal("96.00"), 60, "Snacks & Munchies", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1771303047485-90.png", false),
                        new Product(null, "Oreo Biscuits", new BigDecimal("10.00"), 150, "Snacks & Munchies", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/011e0390-0968-468c-ad19-6cfbfefb0e2a.png", false),
                        new Product(null, "Dettol Handwash", new BigDecimal("99.00"), 30, "Cleaning Essentials", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/91a901bc-f7a4-4d27-a239-29cd63866ba6.png", false),
                        new Product(null, "Surf Excel Matic", new BigDecimal("220.00"), 9, "Cleaning Essentials", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/6bd1fb7f-39d5-40e6-990e-960a9b8dd249.png", false),
                        new Product(null, "Potato (1kg)", new BigDecimal("30.00"), 40, "Fruits & Vegetables", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/097061a9-9b7e-4d7e-88d1-4e3f58fc51e0.jpg", false),
                        new Product(null, "Tomato (500g)", new BigDecimal("20.00"), 15, "Fruits & Vegetables", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/391d8efc-39db-4361-a0fd-ccd4b5ae6729.jpg", false),
                        new Product(null, "Chicken Breast (500g)", new BigDecimal("240.00"), 7, "Meat & Seafood", "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400", true),
                        new Product(null, "Dove Shampoo", new BigDecimal("180.00"), 22, "Beauty & Grooming", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/1ce5dc4b-9114-40e9-9c78-120ef1debc0b.png", false),
                        new Product(null, "Colgate MaxFresh", new BigDecimal("95.00"), 45, "Beauty & Grooming", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1771221584742-16.png", false),
                        new Product(null, "Pepsi (2L)", new BigDecimal("90.00"), 18, "Cold Drinks & Juices", "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=400/da/cms-assets/cms/product/rc-upload-1770356946958-451.png", false)
                ));
            }
        };
    }
}

// --- MODELS ---

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private BigDecimal price;
    private Integer stock;
    private String category;
    private String img;
    private Boolean flash = false;
}

@Entity
@Table(name = "cart_locks")
@Data
@NoArgsConstructor
@AllArgsConstructor
class CartLock {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String phone;
    @Column(name = "product_id")
    private Long productId;
    private Integer qty;
    @Column(name = "lock_expires")
    private LocalDateTime lockExpires;
    private String status = "active";
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public CartLock(String phone, Long productId, Integer qty, LocalDateTime expires) {
        this.phone = phone;
        this.productId = productId;
        this.qty = qty;
        this.lockExpires = expires;
    }
}

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
class SmartOrder {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String phone;
    @Column(columnDefinition = "text")
    private String items;
    private BigDecimal total;
    private String status;
    @Column(name = "payment_method")
    private String paymentMethod;
    @Column(name = "razorpay_order_id")
    private String razorpayOrderId;
    @Column(columnDefinition = "text")
    private String address;
    @Column(name = "delivered_at")
    private LocalDateTime deliveredAt;
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}

@Entity
@Table(name = "inventory_audit")
@Data
@NoArgsConstructor
@AllArgsConstructor
class InventoryAudit {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "admin_phone")
    private String adminPhone;
    @Column(name = "product_id")
    private Long productId;
    @Column(name = "qty_change")
    private Integer qtyChange;
    private String action;
    private LocalDateTime timestamp = LocalDateTime.now();
}

@Entity
@Table(name = "coupons")
@Data
@NoArgsConstructor
@AllArgsConstructor
class Coupon {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true)
    private String code;
    private BigDecimal discountPercentage;
    private boolean active = true;
}

@Entity
@Table(name = "loyalty_accounts")
@Data
@NoArgsConstructor
@AllArgsConstructor
class LoyaltyAccount {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true)
    private String phone;
    private Integer points = 0;
}

@Entity
@Table(name = "stock_subscribers")
@Data
@NoArgsConstructor
@AllArgsConstructor
class StockSubscriber {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long productId;
    private String phone;
}

@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
class Notification {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String phone;
    private String message;
    private boolean read = false;
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}

@Entity
@Table(name = "settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
class Setting {
    @Id
    private String key;
    private String value;
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
}

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true)
    private String phone;
    private String name;
    private String email;
    private String role = "USER";
}

// --- REPOSITORIES ---

interface CartLockRepository extends JpaRepository<CartLock, Long> {
    List<CartLock> findByPhoneAndStatus(String phone, String status);
    Optional<CartLock> findByPhoneAndProductIdAndStatus(String phone, Long productId, String status);
    List<CartLock> findByStatusAndLockExpiresBefore(String status, LocalDateTime expiry);
}
interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
    List<Product> findByFlashTrue();
}
interface OrderRepository extends JpaRepository<SmartOrder, Long> {
    List<SmartOrder> findByStatusNot(String status);
}
interface InventoryAuditRepository extends JpaRepository<InventoryAudit, Long> {}
interface CouponRepository extends JpaRepository<Coupon, Long> {
    Optional<Coupon> findByCodeAndActiveTrue(String code);
}
interface LoyaltyRepository extends JpaRepository<LoyaltyAccount, Long> {
    Optional<LoyaltyAccount> findByPhone(String phone);
}
interface StockSubscriberRepository extends JpaRepository<StockSubscriber, Long> {
    List<StockSubscriber> findByProductId(Long productId);
    void deleteByProductId(Long productId);
}

interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByPhoneOrderByCreatedAtDesc(String phone);
}

interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByPhone(String phone);
}

interface SettingRepository extends JpaRepository<Setting, String> {}

// --- CONTROLLER ---

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
class AppController {

    @Autowired private ProductRepository productRepo;
    @Autowired private CartLockRepository lockRepo;
    @Autowired private OrderRepository orderRepo;
    @Autowired private InventoryAuditRepository auditRepo;
    @Autowired private CouponRepository couponRepo;
    @Autowired private LoyaltyRepository loyaltyRepo;
    @Autowired private StockSubscriberRepository subRepo;
    @Autowired private NotificationRepository notificationRepo;
    @Autowired private UserRepository userRepo;
    @Autowired private SettingRepository settingRepo;

    @PostMapping("/otp/send")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> req) {
        String phone = req.get("phone");
        Optional<User> user = userRepo.findByPhone(phone);
        boolean exists = user.isPresent() && user.get().getName() != null;
        
        return ResponseEntity.ok(Map.of(
            "message", "OTP sent",
            "status", exists ? "EXISTING_USER" : "NEW_USER"
        ));
    }

    @PostMapping("/otp/verify")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> req) {
        String phone = req.get("phone");
        String otp = req.get("otp");
        String type = req.getOrDefault("type", "login");
        Optional<User> existingUser = userRepo.findByPhone(phone);

        // Define expected OTP
        String expectedOtp = "9786060994".equals(phone) ? "9786" : "1234";

        if (otp == null || !otp.equals(expectedOtp)) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid OTP code"));
        }

        if ("login".equals(type)) {
            if (existingUser.isEmpty() || existingUser.get().getName() == null) {
                return ResponseEntity.status(404).body(Map.of("message", "Account not found. Please sign up."));
            }
            User user = existingUser.get();
            // Force ADMIN role for the specific admin phone
            if ("9786060994".equals(phone)) {
                user.setRole("ADMIN");
                userRepo.save(user);
            }
            return ResponseEntity.ok(Map.of(
                "message", "Verified", 
                "token", "mock-jwt-token",
                "role", user.getRole(),
                "phone", user.getPhone()
            ));
        } else {
            // Signup flow
            if (existingUser.isPresent() && existingUser.get().getName() != null) {
                return ResponseEntity.status(400).body(Map.of("message", "Account already exists. Please login."));
            }
            
            String name = req.get("name");
            String email = req.get("email");
            
            User user = existingUser.orElse(new User());
            user.setPhone(phone);
            user.setName(name);
            user.setEmail(email);
            user.setRole("USER");
            userRepo.save(user);

            return ResponseEntity.ok(Map.of(
                "message", "Verified and Registered", 
                "token", "mock-jwt-token",
                "role", user.getRole(),
                "phone", user.getPhone()
            ));
        }
    }

    @PostMapping("/user/update")
    @Transactional
    public ResponseEntity<?> updateProfile(@RequestBody Map<String, String> req) {
        String phone = req.get("phone");
        String name = req.get("name");
        String email = req.get("email");
        User user = userRepo.findByPhone(phone).orElseThrow();
        user.setName(name);
        user.setEmail(email);
        return ResponseEntity.ok(userRepo.save(user));
    }

    @PostMapping("/products")
    @Transactional
    public ResponseEntity<Product> addProduct(@RequestBody Product product) {
        return ResponseEntity.ok(productRepo.save(product));
    }

    @GetMapping("/products")
    public List<Product> getProducts(@RequestParam(name = "category", required = false) String category) {
        if (category != null && !category.isEmpty()) return productRepo.findByCategory(category);
        return productRepo.findAll();
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable("id") Long id) {
        return productRepo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/products/{id}")
    @Transactional
    public ResponseEntity<?> deleteProduct(@PathVariable("id") Long id) {
        if (!productRepo.existsById(id)) return ResponseEntity.notFound().build();
        productRepo.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Product deleted"));
    }

    @Scheduled(fixedRate = 60000)
    @Transactional
    public void cleanupExpiredLocks() {
        cleanupExpiredLocksInternal();
    }

    @Scheduled(fixedRate = 60000)
    @Transactional
    public void checkFlashSaleExpiry() {
        settingRepo.findById("flash_sale_end").ifPresent(setting -> {
            try {
                LocalDateTime endTime = LocalDateTime.parse(setting.getValue(), java.time.format.DateTimeFormatter.ISO_DATE_TIME);
                if (endTime.isBefore(LocalDateTime.now())) {
                    List<Product> flashProducts = productRepo.findByFlashTrue();
                    if (!flashProducts.isEmpty()) {
                        System.out.println(">> FLASH SALE EXPIRED: Reverting " + flashProducts.size() + " products to normal status.");
                        flashProducts.forEach(p -> p.setFlash(false));
                        productRepo.saveAll(flashProducts);
                    }
                }
            } catch (Exception e) {
                System.err.println("Flash Sale Expiry Check Error: " + e.getMessage());
            }
        });
    }

    private void cleanupExpiredLocksInternal() {
        LocalDateTime now = LocalDateTime.now().plusSeconds(3);
        List<CartLock> expiredLocks = lockRepo.findByStatusAndLockExpiresBefore("active", now);
        for (CartLock lock : expiredLocks) {
            productRepo.findById(lock.getProductId()).ifPresent(p -> {
                p.setStock(p.getStock() + lock.getQty());
                productRepo.saveAndFlush(p);
            });
            lock.setStatus("expired");
            lockRepo.saveAndFlush(lock);
        }
    }

    @PostMapping("/cart/add")
    @Transactional
    public ResponseEntity<?> addToCart(@RequestBody Map<String, Object> req) {
        String phone = (String) req.get("phone");
        Long pid = Long.valueOf(req.get("productId").toString());
        Integer qty = (Integer) req.get("qty");
        Product p = productRepo.findById(pid).orElseThrow();
        if (p.getStock() < qty) return ResponseEntity.badRequest().body(Map.of("message", "No stock"));
        p.setStock(p.getStock() - qty);
        productRepo.save(p);
        CartLock lock = lockRepo.findByPhoneAndProductIdAndStatus(phone, pid, "active").orElse(null);
        if (lock != null) {
            lock.setQty(lock.getQty() + qty);
            lock.setLockExpires(LocalDateTime.now().plusMinutes(7));
        } else {
            lock = new CartLock(phone, pid, qty, LocalDateTime.now().plusMinutes(7));
        }
        lockRepo.save(lock);
        return ResponseEntity.ok(lock);
    }

    @GetMapping("/cart")
    public List<CartLock> getCart(@RequestParam("phone") String phone) {
        return lockRepo.findByPhoneAndStatus(phone, "active");
    }

    @DeleteMapping("/cart/{lockId}")
    @Transactional
    public ResponseEntity<?> removeFromCart(@PathVariable("lockId") Long lockId) {
        CartLock lock = lockRepo.findById(lockId).orElseThrow();
        if (lock.getStatus().equals("active")) {
            Product p = productRepo.findById(lock.getProductId()).orElseThrow();
            p.setStock(p.getStock() + lock.getQty());
            productRepo.save(p);
            lock.setStatus("removed");
            lockRepo.save(lock);
        }
        return ResponseEntity.ok(Map.of("message", "Removed"));
    }

    @PostMapping("/cart/extend/{lockId}")
    public ResponseEntity<?> extendLock(@PathVariable("lockId") Long lockId) {
        CartLock lock = lockRepo.findById(lockId).orElseThrow();
        lock.setLockExpires(LocalDateTime.now().plusMinutes(7));
        lockRepo.save(lock);
        return ResponseEntity.ok(lock);
    }

    @GetMapping("/coupons/validate")
    public ResponseEntity<?> validateCoupon(@RequestParam("code") String code) {
        return couponRepo.findByCodeAndActiveTrue(code).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/loyalty")
    public ResponseEntity<?> getLoyalty(@RequestParam("phone") String phone) {
        return ResponseEntity.ok(loyaltyRepo.findByPhone(phone).orElse(new LoyaltyAccount(null, phone, 0)));
    }

    @PostMapping("/notifications/subscribe")
    @Transactional
    public ResponseEntity<?> subscribeToProduct(@RequestBody Map<String, Object> req) {
        System.out.println(">> DEBUG: Subscription request for product: " + req.get("productId") + " by phone: " + req.get("phone"));
        subRepo.save(new StockSubscriber(null, Long.valueOf(req.get("productId").toString()), (String) req.get("phone")));
        return ResponseEntity.ok(Map.of("message", "Subscribed"));
    }

    @PostMapping("/payments/razorpay")
    public ResponseEntity<?> createRazorpayOrder(@RequestBody Map<String, Object> req) {
        try {
            RazorpayClient razorpay = new RazorpayClient(System.getenv("RAZORPAY_KEY_ID"), System.getenv("RAZORPAY_KEY_SECRET"));
            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", new BigDecimal(req.get("total").toString()).multiply(new BigDecimal(100)));
            orderRequest.put("currency", "INR");
            orderRequest.put("receipt", "txn_" + System.currentTimeMillis());
            return ResponseEntity.ok(razorpay.orders.create(orderRequest).toString());
        } catch (Exception e) { return ResponseEntity.status(500).body(e.getMessage()); }
    }

    @PostMapping("/orders")
    @Transactional
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> req) {
        try {
            System.out.println("Processing order: " + req);
            SmartOrder order = new SmartOrder();
            String phone = (String) req.get("phone");
            BigDecimal total = new BigDecimal(req.get("total").toString());
            order.setPhone(phone);
            order.setTotal(total);
            order.setItems(req.get("items").toString());
            
            String method = (String) req.getOrDefault("paymentMethod", "RAZORPAY");
            order.setPaymentMethod(method);
            
            // Logic: Razorpay is PAID immediately, COD is PLACED
            if ("COD".equals(method)) {
                order.setStatus("PLACED");
            } else {
                order.setStatus("PAID");
            }
            
            order.setRazorpayOrderId((String) req.get("razorpayOrderId"));
            order.setAddress((String) req.get("address"));
            orderRepo.save(order);

            if (req.containsKey("pointsUsed")) {
                Integer pointsUsed = Integer.valueOf(req.get("pointsUsed").toString());
                if (pointsUsed > 0) {
                    LoyaltyAccount account = loyaltyRepo.findByPhone(phone).orElseThrow(() -> new RuntimeException("Loyalty account not found for points redemption"));
                    account.setPoints(account.getPoints() - pointsUsed);
                    loyaltyRepo.save(account);
                }
            }
            LoyaltyAccount account = loyaltyRepo.findByPhone(phone).orElse(new LoyaltyAccount(null, phone, 0));
            account.setPoints(account.getPoints() + total.divide(new BigDecimal("100"), 0, java.math.RoundingMode.FLOOR).intValue());
            loyaltyRepo.save(account);
            
            if (req.containsKey("couponCode") && req.get("couponCode") != null) {
                String couponCode = req.get("couponCode").toString();
                couponRepo.findByCodeAndActiveTrue(couponCode).ifPresent(c -> {
                    c.setActive(false);
                    couponRepo.save(c);
                    System.out.println("Coupon " + couponCode + " deactivated after use.");
                });
            }

            processInventoryForOrder(order, req);
            System.out.println("Order created successfully: " + order.getId());
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            System.err.println("Order failed: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error creating order: " + e.getMessage());
        }
    }

    private void processInventoryForOrder(SmartOrder order, Map<String, Object> req) {
        List<CartLock> locks = lockRepo.findByPhoneAndStatus(order.getPhone(), "active");
        locks.forEach(l -> {
            l.setStatus("completed");
            auditRepo.save(new InventoryAudit(null, "SYSTEM (Order " + order.getId() + ")", l.getProductId(), -l.getQty(), "SALE", LocalDateTime.now()));
        });
        lockRepo.saveAll(locks);
    }

    @PostMapping("/admin/refill")
    @Transactional
    public ResponseEntity<?> refillStock(@RequestBody Map<String, Object> req) {
        try {
            Long productId = Long.valueOf(req.get("productId").toString());
            Integer qty = Integer.valueOf(req.get("qty").toString());
            String adminPhone = (String) req.getOrDefault("adminPhone", "Admin");
            
            Product p = productRepo.findById(productId).orElseThrow(() -> new RuntimeException("Product not found: " + productId));
            p.setStock(p.getStock() + qty);
            productRepo.save(p);
            
            auditRepo.save(new InventoryAudit(null, adminPhone, productId, qty, "REFILL", LocalDateTime.now()));
            
            List<StockSubscriber> subs = subRepo.findByProductId(productId);
            System.out.println(">> DEBUG: Found " + subs.size() + " subscribers for product ID: " + productId);
            if (!subs.isEmpty()) {
                System.out.println(">> ALERT: Notifying " + subs.size() + " customers about " + p.getName());
                subs.forEach(sub -> {
                    System.out.println(">> DEBUG: Creating notification for " + sub.getPhone());
                    notificationRepo.save(new Notification(null, sub.getPhone(), "Good news! " + p.getName() + " is back in stock.", false, LocalDateTime.now()));
                });
                subRepo.deleteByProductId(productId);
            }
            return ResponseEntity.ok(p);
        } catch (Exception e) {
            System.err.println("Refill Error: " + e.getMessage());
            return ResponseEntity.status(500).body("Refill Error: " + e.getMessage());
        }
    }

    @GetMapping("/admin/dashboard")
    @Transactional
    public ResponseEntity<?> getDashboard() {
        LocalDateTime now = LocalDateTime.now();
        return ResponseEntity.ok(Map.of(
            "totalProducts", productRepo.count(),
            "lowStockCount", productRepo.findAll().stream().filter(p -> p.getStock() < 10).count(),
            "activeLocks", lockRepo.findAll().stream().filter(l -> l.getStatus().equals("active") && l.getLockExpires().isAfter(now)).count()
        ));
    }

    @GetMapping("/admin/analytics")
    public ResponseEntity<?> getAnalytics() {
        List<SmartOrder> orders = orderRepo.findAll();
        BigDecimal totalRevenue = orders.stream().map(SmartOrder::getTotal).reduce(BigDecimal.ZERO, BigDecimal::add);
        return ResponseEntity.ok(Map.of("totalRevenue", totalRevenue, "totalOrders", orders.size(), "pendingOrders", orders.stream().filter(o -> o.getStatus().equals("PENDING")).count()));
    }

    @GetMapping("/admin/orders")
    public List<SmartOrder> getAdminOrders() {
        return orderRepo.findByStatusNot("DELIVERED");
    }

    @PatchMapping("/admin/orders/{id}/status")
    @Transactional
    public ResponseEntity<?> updateOrderStatus(@PathVariable("id") Long id, @RequestBody Map<String, String> req) {
        SmartOrder order = orderRepo.findById(id).orElseThrow();
        String newStatus = req.get("status");
        
        if ("DELIVERED".equals(newStatus)) {
            order.setDeliveredAt(LocalDateTime.now());
            // Automatically mark COD as PAID upon delivery
            if ("COD".equals(order.getPaymentMethod())) {
                order.setStatus("PAID");
            } else {
                order.setStatus("DELIVERED");
            }
        } else {
            order.setStatus(newStatus);
        }
        
        return ResponseEntity.ok(orderRepo.save(order));
    }

    @GetMapping("/admin/audits")
    public List<InventoryAudit> getAudits() {
        return auditRepo.findAll(org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "timestamp"));
    }

    @GetMapping("/notifications")
    public ResponseEntity<?> getNotifications(@RequestParam("phone") String phone) {
        System.out.println(">> DEBUG: API Request - Fetching notifications for phone: [" + phone + "]");
        List<Notification> notes = notificationRepo.findByPhoneOrderByCreatedAtDesc(phone);
        System.out.println(">> DEBUG: API Result - Found " + notes.size() + " notifications for [" + phone + "]");
        return ResponseEntity.ok(notes);
    }

    @PatchMapping("/notifications/{id}/read")
    public ResponseEntity<?> markNotificationRead(@PathVariable("id") Long id) {
        Notification n = notificationRepo.findById(id).orElseThrow();
        n.setRead(true);
        return ResponseEntity.ok(notificationRepo.save(n));
    }

    // --- ADMIN COUPON ENDPOINTS ---

    @GetMapping("/admin/coupons")
    public ResponseEntity<List<Coupon>> getAllCoupons() {
        return ResponseEntity.ok(couponRepo.findAll());
    }

    @PostMapping("/admin/coupons")
    public ResponseEntity<?> createCoupon(@RequestBody Coupon coupon) {
        try {
            coupon.setCode(coupon.getCode().toUpperCase());
            return ResponseEntity.ok(couponRepo.save(coupon));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Failed to clear coupon, maybe duplicate code."));
        }
    }

    @DeleteMapping("/admin/coupons/{id}")
    @Transactional
    public ResponseEntity<?> deleteCoupon(@PathVariable("id") Long id) {
        if (!couponRepo.existsById(id)) return ResponseEntity.notFound().build();
        couponRepo.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Coupon deleted"));
    }

    // --- SETTINGS ENDPOINTS ---

    @GetMapping("/settings/{key}")
    public ResponseEntity<?> getSetting(@PathVariable("key") String key) {
        return settingRepo.findById(key)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/settings")
    @Transactional
    public ResponseEntity<?> updateSetting(@RequestBody Map<String, String> req) {
        String adminPhone = req.get("adminPhone");
        // Verify if the requester is an admin
        Optional<User> admin = userRepo.findByPhone(adminPhone);
        if (admin.isEmpty() || !"ADMIN".equals(admin.get().getRole())) {
            return ResponseEntity.status(403).body(Map.of("message", "Unauthorized. Admin access required."));
        }

        String key = req.get("key");
        String value = req.get("value");
        if (key == null || value == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Key and Value are required"));
        }

        Setting setting = settingRepo.findById(key).orElse(new Setting());
        setting.setKey(key);
        setting.setValue(value);
        setting.setUpdatedAt(LocalDateTime.now());
        return ResponseEntity.ok(settingRepo.save(setting));
    }
}
