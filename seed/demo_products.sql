-- Produtos de demonstração (preços e nomes fictícios).
-- Requer pelo menos uma conta de vendedor: registe-se em "Criar conta > Quero vender".
INSERT INTO products (seller_id, name, description, category, image_url, price_cents, currency, stock)
SELECT s.id, p.name, p.description, p.category, '', p.price_cents, 'MZN', p.stock
FROM (SELECT id FROM users WHERE role = 'seller' ORDER BY id LIMIT 1) s
CROSS JOIN (VALUES
  ('Smartphone Aurora 128 GB', 'Ecrã de 6,5", câmara dupla e bateria para o dia todo.', 'telefones', 1850000, 12),
  ('Smartphone Aurora Lite 64 GB', 'O essencial num telemóvel simples e fiável.', 'telefones', 1090000, 20),
  ('Carregador rápido 20 W', 'Carregamento rápido com porta USB-C.', 'acessorios', 85000, 40),
  ('Cabo USB-C reforçado 1 m', 'Cabo resistente para carregar e transferir dados.', 'acessorios', 25000, 80),
  ('Powerbank Volt 10 000 mAh', 'Duas portas USB e indicador de carga.', 'acessorios', 145000, 3),
  ('Auriculares sem fios Pulse', 'Estojo de carregamento e até 20 horas de autonomia.', 'audio', 220000, 25),
  ('Coluna portátil Wave', 'Som potente e resistente a salpicos.', 'audio', 195000, 0),
  ('Portátil Nimbus 14"', '8 GB de memória e 256 GB de armazenamento SSD.', 'computadores', 3450000, 6),
  ('Relógio inteligente Orbit', 'Mede passos, sono e notificações do telemóvel.', 'relogios', 165000, 15)
) AS p(name, description, category, price_cents, stock);
