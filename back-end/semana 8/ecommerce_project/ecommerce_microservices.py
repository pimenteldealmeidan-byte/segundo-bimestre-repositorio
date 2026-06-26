class UserService:
    def __init__(self):
        self.users = []

    def add_user(self, user):
        self.users.append(user)

    def user_exists(self, user):
        return user in self.users


class ProductService:
    def __init__(self):
        self.products = []

    def add_product(self, product):
        self.products.append(product)

    def check_availability(self, product):
        return product in self.products


class OrderService:
    def __init__(self):
        self.orders = []

    def place_order(self, user, product, user_service, product_service):
        if not user_service.user_exists(user):
            return "User not found"

        if product_service.check_availability(product):
            self.orders.append((user, product))
            return "Order placed successfully"

        return "Product not available"


# Running system
user_service = UserService()
product_service = ProductService()
order_service = OrderService()

user_service.add_user("Alice")
product_service.add_product("Laptop")

print(order_service.place_order("Alice", "Laptop", user_service, product_service))
print(order_service.orders)