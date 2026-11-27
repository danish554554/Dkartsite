import pg from 'pg';

const pool = new pg.Pool({
  connectionString: 'postgresql://postgres.ptkybunorwwbejtbxsda:.%2FTQ%25L%2BRq%3Fs94sv@aws-0-ap-northeast-1.pooler.supabase.com:6543/postgres',
  ssl: { rejectUnauthorized: false }
});

const PRODUCTS_DATA = [
  {
    id: 19,
    images: [
      '/uploads/kemei-rechargeable-hair-remover-usage.webp',
      '/uploads/kemei-rechargeable-hair-remover-main.webp',
      '/uploads/kemei-rechargeable-hair-remover-blade.webp',
      '/uploads/kemei-rechargeable-hair-remover-features.webp'
    ],
    reviews: [
      { name: 'Sana Tariq', city: 'Lahore', rating: 5, comment: 'Very gentle on skin and rechargeable battery lasts long. Delivered on time.', images: ['/uploads/kemei-review-1.webp'] },
      { name: 'Ayesha Khan', city: 'Karachi', rating: 5, comment: 'Original Kemei product, painless hair removal for arms and legs. Packing was neat.', images: ['/uploads/kemei-review-2.webp'] },
      { name: 'Hira Malik', city: 'Islamabad', rating: 5, comment: 'Compact and easy to carry in travel pouch. Worth the price.', images: ['/uploads/kemei-review-3.webp', '/uploads/kemei-review-4.webp'] },
      { name: 'Zoya Ahmed', city: 'Rawalpindi', rating: 5, comment: 'Works smoothly without any skin irritation. Highly recommended!', images: [] }
    ]
  },
  {
    id: 25,
    images: [
      '/uploads/stainless-steel-deep-fryer-pot-main.webp',
      '/uploads/stainless-steel-deep-fryer-pot-basket.webp',
      '/uploads/stainless-steel-deep-fryer-pot-dimensions.webp',
      '/uploads/stainless-steel-deep-fryer-pot-cooking.webp'
    ],
    reviews: [
      { name: 'Mrs. Kamran', city: 'Lahore', rating: 5, comment: 'Heavy stainless steel quality! Saves so much cooking oil for fries and nuggets.', images: ['/uploads/stainless-steel-deep-fryer-review-1.webp'] },
      { name: 'Farah Javed', city: 'Karachi', rating: 5, comment: 'Strainer basket is very sturdy and easy to clean. Best kitchen item!', images: ['/uploads/stainless-steel-deep-fryer-review-2.webp'] },
      { name: 'Nadia Usman', city: 'Faisalabad', rating: 5, comment: 'Perfect size for family snacks and samosas. Fast COD delivery.', images: [] }
    ]
  },
  {
    id: 83,
    images: [
      '/uploads/daling-electric-nose-trimmer-main.webp',
      '/uploads/daling-electric-nose-trimmer-features.webp',
      '/uploads/daling-electric-nose-trimmer-blade.webp',
      '/uploads/daling-electric-nose-trimmer-washable.webp',
      '/uploads/daling-electric-nose-trimmer-usage.webp'
    ],
    reviews: [
      { name: 'Usman Raza', city: 'Karachi', rating: 5, comment: 'Original Daling trimmer. Quiet motor and cuts cleanly without pulling hair.', images: ['/uploads/daling-nose-trimmer-review-1.webp'] },
      { name: 'Bilal Sheikh', city: 'Lahore', rating: 5, comment: 'Washable head and sturdy body. Great value for money.', images: ['/uploads/daling-nose-trimmer-review-2.webp'] },
      { name: 'Hamza Ali', city: 'Islamabad', rating: 5, comment: 'Received in 2 days, works smoothly. Recommended!', images: [] }
    ]
  },
  {
    id: 100,
    images: [
      '/uploads/electric-lint-remover-fabric-shaver-main.webp',
      '/uploads/electric-lint-remover-fabric-shaver-blades.webp',
      '/uploads/electric-lint-remover-fabric-shaver-container.webp',
      '/uploads/electric-lint-remover-fabric-shaver-usage.webp',
      '/uploads/electric-lint-remover-fabric-shaver-usb.webp'
    ],
    reviews: [
      { name: 'Sadia Noor', city: 'Islamabad', rating: 5, comment: 'Made my old winter sweaters look brand new! USB rechargeable is super convenient.', images: ['/uploads/lint-remover-review-1.webp'] },
      { name: 'Tariq Mahmood', city: 'Lahore', rating: 5, comment: 'Strong suction and sharp blades, safely removes lint from coats and blankets.', images: ['/uploads/lint-remover-review-2.webp'] },
      { name: 'Amna Zafar', city: 'Karachi', rating: 5, comment: 'Must have for winter clothes. Works great!', images: ['/uploads/lint-remover-review-3.webp'] }
    ]
  },
  {
    id: 101,
    images: [
      '/uploads/eyebrow-trimmer-facial-remover-main.webp',
      '/uploads/eyebrow-trimmer-facial-remover-precision.webp',
      '/uploads/eyebrow-trimmer-facial-remover-light.webp',
      '/uploads/eyebrow-trimmer-facial-remover-blades.webp',
      '/uploads/eyebrow-trimmer-facial-remover-usage.webp'
    ],
    reviews: [
      { name: 'Mahnoor Fatima', city: 'Lahore', rating: 5, comment: 'Built-in LED light makes shaping eyebrows so easy and painless.', images: ['/uploads/eyebrow-trimmer-customer-review-photo-1.webp'] },
      { name: 'Laiba Khan', city: 'Karachi', rating: 5, comment: 'Zero cuts or redness! Looks like a luxury lipstick in my handbag.', images: ['/uploads/eyebrow-trimmer-customer-review-photo-2.webp', '/uploads/eyebrow-trimmer-customer-review-photo-3.webp'] },
      { name: 'Areeba Tariq', city: 'Rawalpindi', rating: 5, comment: 'Same as picture, works really well on upper lips and chin too.', images: ['/uploads/eyebrow-trimmer-customer-review-photo-4.webp', '/uploads/eyebrow-trimmer-customer-review-photo-5.webp'] }
    ]
  },
  {
    id: 132,
    images: [
      '/uploads/electric-razor-women-waterproof-main.webp',
      '/uploads/electric-razor-women-waterproof-blades.webp',
      '/uploads/electric-razor-women-waterproof-bodyzones.webp',
      '/uploads/electric-razor-women-waterproof-bikini.webp',
      '/uploads/electric-razor-women-waterproof-colors.webp',
      '/uploads/electric-razor-women-waterproof-ergonomic.webp',
      '/uploads/electric-razor-women-waterproof-shower.webp',
      '/uploads/electric-razor-women-waterproof-usb-charge.webp',
      '/uploads/electric-razor-women-waterproof-washable.webp'
    ],
    reviews: [
      { name: 'Rida Zainab', city: 'Karachi', rating: 5, comment: 'Waterproof and super gentle for sensitive skin. USB charging works great.', images: [] },
      { name: 'Mehwish Hayat', city: 'Lahore', rating: 5, comment: 'No razor burns at all. Very sleek design and fast delivery.', images: [] },
      { name: 'Neha Ali', city: 'Islamabad', rating: 5, comment: '100% satisfied with quality and packaging.', images: [] }
    ]
  },
  {
    id: 141,
    images: [
      '/uploads/electric-foot-callus-remover-main.webp',
      '/uploads/electric-foot-callus-remover-features.webp',
      '/uploads/electric-foot-callus-remover-rollers.webp',
      '/uploads/electric-foot-callus-remover-results.webp',
      '/uploads/electric-foot-callus-remover-charging.webp'
    ],
    reviews: [
      { name: 'Shazia Begum', city: 'Lahore', rating: 5, comment: 'Removed dry cracked skin from heels in one use! Salon pedicure at home.', images: [] },
      { name: 'Kiran Shah', city: 'Karachi', rating: 5, comment: 'LED light and extra roller heads are very useful. Powerful motor.', images: [] },
      { name: 'Saima Waqar', city: 'Multan', rating: 5, comment: 'Great quality and rechargeable. Highly recommended.', images: [] }
    ]
  },
  {
    id: 145,
    images: [
      '/uploads/hair-straightener-brush-2in1-antiscald.webp',
      '/uploads/hair-straightener-brush-2in1-main.webp',
      '/uploads/hair-straightener-brush-2in1-heating.webp',
      '/uploads/hair-straightener-brush-2in1-controls.webp',
      '/uploads/hair-straightener-brush-2in1-styling.webp'
    ],
    reviews: [
      { name: 'Anum Qureshi', city: 'Islamabad', rating: 5, comment: 'Heats up in 30 seconds and anti-scald teeth protect scalp. Very fast straightening!', images: ['/uploads/hair-straightener-brush-2in1-review-1.webp'] },
      { name: 'Fatima Butt', city: 'Lahore', rating: 5, comment: 'Leaves hair smooth and frizz-free without flat-iron damage.', images: [] },
      { name: 'Nimra Asif', city: 'Karachi', rating: 5, comment: 'Received in neat box, works smoothly.', images: [] }
    ]
  },
  {
    id: 149,
    images: [
      '/uploads/kemei-2in1-ladies-shaver-epilator-speeds.webp',
      '/uploads/kemei-hair-remover-main.webp',
      '/uploads/kemei-hair-remover-blades.webp',
      '/uploads/kemei-hair-remover-cordless.webp',
      '/uploads/kemei-hair-remover-features.webp',
      '/uploads/kemei-hair-remover-lifestyle.webp',
      '/uploads/kemei-hair-remover-packaging.webp',
      '/uploads/kemei-hair-remover-unboxing1.webp',
      '/uploads/kemei-hair-remover-unboxing2.webp'
    ],
    reviews: [
      { name: 'Shaista Thaheem', city: 'Multan', rating: 5, comment: 'I received the parcel so fast! Same as in picture. Used it, effective work fast. Highly recommended!', images: ['/uploads/kemei-lady-shaver-customer-review-photo-1.webp', '/uploads/kemei-lady-shaver-customer-review-photo-2.webp'] },
      { name: 'Tahira Parveen', city: 'Lahore', rating: 5, comment: 'Original product mila hai. Epilator head baal root se nikalta hai aur shaver head pain-free hai.', images: ['/uploads/kemei-lady-shaver-customer-review-photo-3.webp', '/uploads/kemei-lady-shaver-customer-review-photo-4.webp'] },
      { name: 'Quratulain', city: 'Karachi', rating: 5, comment: 'Good packing and delivery on time. Attachments complete hain.', images: ['/uploads/kemei-lady-shaver-customer-review-photo-5.webp'] },
      { name: 'Ayesha Tabassum', city: 'Faisalabad', rating: 5, comment: 'Quality bohot achi hai. Sensitive skin par bhi safe hai.', images: [] }
    ]
  },
  {
    id: 150,
    images: [
      '/uploads/vgr-v353-electric-foil-shaver-main.webp',
      '/uploads/vgr-v353-electric-foil-shaver-blades-trimmer.webp',
      '/uploads/vgr-v353-electric-foil-shaver-box-kit.webp',
      '/uploads/vgr-v353-electric-foil-shaver-colors.webp',
      '/uploads/vgr-v353-electric-foil-shaver-dry-shave.webp',
      '/uploads/vgr-v353-electric-foil-shaver-studio.webp'
    ],
    reviews: [
      { name: 'Salman Raza', city: 'Karachi', rating: 5, comment: 'Original VGR aluminum body shaver. Gives a clean zero-cut shave!', images: ['/uploads/vgr-v353-customer-review-photo-1.webp'] },
      { name: 'Imran Siddiqui', city: 'Lahore', rating: 5, comment: 'Lightweight, strong battery backup, and sleek metallic finish.', images: ['/uploads/vgr-v353-customer-review-photo-2.webp'] },
      { name: 'Faisal Mehmood', city: 'Islamabad', rating: 5, comment: 'Best foil shaver in this price range. Delivered fast.', images: [] }
    ]
  },
  {
    id: 250,
    images: [
      '/uploads/mobile-stand-adjustable-desktop-holder-main.webp',
      '/uploads/mobile-stand-adjustable-desktop-holder-angle.webp',
      '/uploads/mobile-stand-adjustable-desktop-holder-dimensions.webp',
      '/uploads/mobile-stand-adjustable-desktop-holder-features.webp',
      '/uploads/mobile-stand-adjustable-desktop-holder-foldable.webp',
      '/uploads/mobile-stand-adjustable-desktop-holder-usage.webp'
    ],
    reviews: [
      { name: 'Umar Farooq', city: 'Lahore', rating: 5, comment: 'Very sturdy and heavy base, easily holds my phone and iPad without tilting.', images: ['/uploads/mobile-stand-customer-review-photo-1.webp', '/uploads/mobile-stand-customer-review-photo-2.webp'] },
      { name: 'Saad Bin Tariq', city: 'Karachi', rating: 5, comment: 'Foldable pocket design is awesome. Anti-slip silicone pads protect phone.', images: ['/uploads/mobile-stand-customer-review-photo-3.webp', '/uploads/mobile-stand-customer-review-photo-4.webp', '/uploads/mobile-stand-customer-review-photo-5.webp'] },
      { name: 'Hammad Ali', city: 'Islamabad', rating: 5, comment: 'Great quality for online classes and desk setup!', images: ['/uploads/mobile-stand-customer-review-photo-6.webp', '/uploads/mobile-stand-customer-review-photo-7.webp', '/uploads/mobile-stand-customer-review-photo-8.webp'] },
      { name: 'Daniyal Khan', city: 'Rawalpindi', rating: 5, comment: '100% same as shown, value for money.', images: ['/uploads/mobile-stand-customer-review-photo-9.webp', '/uploads/mobile-stand-customer-review-photo-10.webp'] }
    ]
  },
  {
    id: 308,
    images: [
      '/uploads/kemei-3in1-shaver-trimmer-men-hero.webp',
      '/uploads/kemei-3in1-shaver-trimmer-men-lifestyle.webp',
      '/uploads/kemei-3in1-shaver-trimmer-men-attachments.webp',
      '/uploads/kemei-3in1-shaver-trimmer-men-features.webp',
      '/uploads/kemei-3in1-shaver-trimmer-men-box.webp',
      '/uploads/kemei-3in1-shaver-trimmer-men-specs.webp',
      '/uploads/kemei-3in1-shaver-trimmer-men-closeup.webp'
    ],
    reviews: [
      { name: 'Zubair Khan', city: 'Karachi', rating: 5, comment: 'Original Kemei 3-in-1 kit. All 3 heads work smoothly and battery backup is solid.', images: ['/uploads/kemei-3in1-trimmer-customer-review-photo-1.webp', '/uploads/kemei-3in1-trimmer-customer-review-photo-2.webp', '/uploads/kemei-3in1-trimmer-customer-review-photo-3.webp'] },
      { name: 'Hamza Tariq', city: 'Lahore', rating: 5, comment: 'Good product at affordable cost. Working perfect with all attachments found in pack.', images: ['/uploads/kemei-3in1-trimmer-customer-review-photo-4.webp', '/uploads/kemei-3in1-trimmer-customer-review-photo-5.webp'] },
      { name: 'Anjum Saleem', city: 'Quetta', rating: 5, comment: 'Very good quality at reasonable price. Packing and shipping also good.', images: ['/uploads/kemei-3in1-trimmer-customer-review-photo-6.webp', '/uploads/kemei-3in1-trimmer-customer-review-photo-7.webp'] },
      { name: 'Asad Malik', city: 'Abbottabad', rating: 5, comment: 'Best grooming machine for men, clean shave and sharp beard trimming.', images: ['/uploads/kemei-3in1-trimmer-customer-review-photo-8.webp', '/uploads/kemei-3in1-trimmer-customer-review-photo-9.webp'] }
    ]
  },
  {
    id: 399,
    images: [
      '/uploads/hair-oil-applicator-comb-hero.webp',
      '/uploads/hair-oil-applicator-comb-direct-root-application.webp',
      '/uploads/hair-oil-applicator-comb-precise-clean-comparison.webp',
      '/uploads/hair-oil-applicator-comb-men-women-daily-routine.webp',
      '/uploads/hair-oil-applicator-comb-refill-and-usage-guide.webp',
      '/uploads/hair-oil-applicator-comb-dimensions-specs.webp'
    ],
    reviews: [
      { name: 'Hania', city: 'Lahore', rating: 5, comment: 'Good quality with affordable price size is greater than my expectations and delivered on time 100% recommend', images: ['/uploads/hair-oil-comb-customer-review-photo-1.webp', '/uploads/hair-oil-comb-customer-review-photo-2.webp'] },
      { name: 'Minsa', city: 'Karachi', rating: 5, comment: 'Got my parcel. Amazing product, metal roller balls se oil directly roots mein lag jata hai baghair hath gande kiye. Very useful!', images: ['/uploads/hair-oil-comb-customer-review-photo-3.webp', '/uploads/hair-oil-comb-customer-review-photo-4.webp', '/uploads/hair-oil-comb-customer-review-photo-5.webp', '/uploads/hair-oil-comb-customer-review-photo-6.webp', '/uploads/hair-oil-comb-customer-review-photo-7.webp'] },
      { name: 'Tina', city: 'Islamabad', rating: 5, comment: "Amazing, 😻 I really love it it's same as shown 100% recommended! Packaging was also very neat.", images: [] },
      { name: 'Ayesha Tariq', city: 'Faisalabad', rating: 5, comment: 'Rosemary oil use karne k liye liya tha, result bohot acha hai. Teeth smoothly massage karte hain aur oil waste bilkul nahi hota.', images: [] },
      { name: 'Zainab Fatima', city: 'Rawalpindi', rating: 5, comment: 'Super convenient and clean. Dropper sath diya hua hai fill karna asan hai. Fast delivery in Rawalpindi.', images: [] },
      { name: 'Bilal Ahmed', city: 'Multan', rating: 5, comment: 'Minoxidil application k liye best tool hai. Scalp par seedha lagta hai baalon mein nahi phasta. Worth every rupee.', images: [] }
    ]
  }
];

async function restore() {
  const client = await pool.connect();
  try {
    for (const item of PRODUCTS_DATA) {
      const pRes = await client.query('SELECT id, title FROM products WHERE id = $1', [item.id]);
      if (!pRes.rows[0]) {
        console.warn(`Product ID ${item.id} not found, skipping.`);
        continue;
      }
      const title = pRes.rows[0].title;

      const imgCountRes = await client.query('SELECT COUNT(*) FROM product_images WHERE product_id = $1', [item.id]);
      if (parseInt(imgCountRes.rows[0].count, 10) === 0) {
        for (let i = 0; i < item.images.length; i++) {
          await client.query(
            'INSERT INTO product_images (product_id, url, alt_text, is_primary, display_order) VALUES ($1, $2, $3, $4, $5)',
            [item.id, item.images[i], title, i === 0, i]
          );
        }
        console.log(`✅ Restored ${item.images.length} images for #${item.id} (${title.slice(0, 40)}...)`);
      }

      const revCountRes = await client.query('SELECT COUNT(*) FROM reviews WHERE product_id = $1', [item.id]);
      if (parseInt(revCountRes.rows[0].count, 10) === 0) {
        for (const r of item.reviews) {
          await client.query(
            'INSERT INTO reviews (product_id, user_name, city, rating, comment, images, verified_purchase) VALUES ($1, $2, $3, $4, $5, $6, true)',
            [item.id, r.name, r.city, r.rating, r.comment, JSON.stringify(r.images)]
          );
        }
        await client.query('UPDATE products SET rating_count = $1, rating_average = 5.0 WHERE id = $2', [item.reviews.length, item.id]);
        console.log(`✅ Restored ${item.reviews.length} reviews for #${item.id}`);
      }
    }
    console.log('\n🎉 All missing product images & reviews restored!');
  } finally {
    client.release();
    await pool.end();
  }
}

restore().catch(err => {
  console.error(err);
  process.exit(1);
});
