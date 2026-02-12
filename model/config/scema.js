export const getSchemaOverview = async (db) => {
  const collections = await db.listCollections().toArray();
  console.log('collections:',collections)
  const schema = {};

  for (const col of collections) {
    const name = col.name;
    const sample = await db.collection(name).findOne();
    schema[name] = sample || {};
  }

  return schema;
};

export const promptSchemaDescription = (schema) => {
  return Object.entries(schema)
    .map(([col, fields]) => {
      const keys = Object.keys(fields || {}).join(", ");
      return `${col}:\n  Fields: ${keys}`;
    })
    .join("\n\n");
};
