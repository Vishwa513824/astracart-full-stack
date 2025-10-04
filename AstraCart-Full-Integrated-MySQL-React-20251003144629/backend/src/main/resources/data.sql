-- data.sql : sample data for AstraCart (inserts)
INSERT INTO users (username, password) VALUES
('vishwa', '$2a$10$examplehashedpassword1234567890abcd'),
('admin', '$2a$10$examplehashedpassword0987654321abcd');

INSERT INTO cloth (name, color, price, image_url) VALUES
('Classic Blue Kurta', '0000FF', 799.00, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80&auto=format&fit=crop'),
('Elegant Red Saree', 'FF0000', 1299.00, 'https://images.unsplash.com/photo-1520975913048-6b7d6f84f2dd?w=800&q=80&auto=format&fit=crop'),
('Green Casual Shirt', '00FF00', 599.00, 'https://images.unsplash.com/photo-1617692857093-0d1efb6a7c1a?w=800&q=80&auto=format&fit=crop'),
('Black Graphic T-shirt', '000000', 399.00, 'https://images.unsplash.com/photo-1585386959984-a4155221f2a0?w=800&q=80&auto=format&fit=crop'),
('Summer Floral Dress', 'FFFF66', 1499.00, 'https://images.unsplash.com/photo-1503342452485-86f7f0ff6d6a?w=800&q=80&auto=format&fit=crop'),
('Denim Jacket', '5A8B9F', 2199.00, 'https://images.unsplash.com/photo-1585386959984-2b3f3b9d5f3a?w=800&q=80&auto=format&fit=crop');
