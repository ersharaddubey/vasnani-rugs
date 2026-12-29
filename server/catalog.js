// Product catalogue stored in MongoDB, shared by every server entry point.
export function catalogStore(mongoose) {
  const Product = mongoose.models.Product ||
    mongoose.model('Product', new mongoose.Schema({ id: { type: Number, required: true, unique: true } }, { strict: false, versionKey: false }));
  return {
    list: () => Product.find({}, { _id: 0 }).sort({ id: 1 }).lean(),
    // Upsert first, then remove: a failure midway never leaves the shop empty.
    save: async (list) => {
      await Product.bulkWrite(list.map((p) => ({ replaceOne: { filter: { id: p.id }, replacement: p, upsert: true } })));
      await Product.deleteMany({ id: { $nin: list.map((p) => p.id) } });
    },
  };
}
