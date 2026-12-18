INSERT INTO products (
    name,
    description,
    price_cents,
    image_url,
    category
)
SELECT
    seed.name,
    seed.description,
    seed.price_cents,
    seed.image_url,
    seed.category
FROM (
    VALUES
    (
        'Classic New York Cheesecake',
        'Rich and creamy vanilla cheesecake with a buttery biscuit base.',
        749,
        'assets/images/nycheesecake.png',
        'Cheesecake'
    ),
    (
        'Chocolate Ganache Cheesecake',
        'Creamy cheesecake topped with rich chocolate ganache.',
        749,
        'assets/images/chocolatecheesecake.png',
        'Cheesecake'
    ),
    (
        'Basque Burnt Cheesecake',
        'Soft baked cheesecake with a caramelised top.',
        849,
        'assets/images/bakedcreamycheesecake.png',
        'Cheesecake'
    ),
    (
        'Mixed Berry Cheesecake',
        'Creamy cheesecake topped with mixed berries.',
        949,
        'assets/images/fruitcheesecake.png',
        'Cheesecake'
    ),
    (
        'Classic Glazed Doughnut',
        'Soft golden doughnut finished with a sweet glaze.',
        499,
        'assets/images/glazedonut.png',
        'Doughnut'
    ),
    (
        'Maple-Glazed Doughnut',
        'Soft doughnut coated with a maple glaze.',
        599,
        'assets/images/mapleglazedonut.png',
        'Doughnut'
    )
) AS seed (
    name,
    description,
    price_cents,
    image_url,
    category
)
WHERE NOT EXISTS (
    SELECT 1
    FROM products AS existing
    WHERE existing.name = seed.name
);