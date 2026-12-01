import type { Core } from '@strapi/strapi';

function stripPrefix(text: string) {
  return text.replace(/^\d{1,3}\s+/, '');
}

function isHiddenInContentManager(schema: any) {
  return (
    schema?.pluginOptions?.['content-manager']?.visible === false ||
    schema?.__schema__?.pluginOptions?.['content-manager']?.visible === false
  );
}

export default ({ strapi }: { strapi: Core.Strapi }) => ({
  getContentTypes() {
    const visible = Object.entries(strapi.contentTypes).filter(
      ([uid, schema]: [string, any]) =>
        (uid.startsWith('api::') || (uid.startsWith('plugin::') && uid !== 'plugin::content-manager-organizer.content-manager-configuration')) &&
        (schema.kind === 'collectionType' || schema.kind === 'singleType') &&
        !isHiddenInContentManager(schema)
    );

    const baseNameOf = ([uid, schema]: [string, any]): string =>
      schema.info?.singularName || uid.match(/(?:api|plugin)::[^.]+\.([^/&#?]+)/)?.[1] || uid;

    const nameCounts = new Map<string, number>();
    for (const entry of visible) {
      const name = baseNameOf(entry);
      nameCounts.set(name, (nameCounts.get(name) ?? 0) + 1);
    }

    return visible
      .map((entry) => {
        const [uid, schema] = entry as [string, any];
        const baseName = baseNameOf(entry);
        const singularName = (nameCounts.get(baseName) ?? 0) > 1 ? uid : baseName;
        const displayName = schema.info?.displayName || baseName;

        return {
          uid,
          singularName,
          displayName,
          cleanDisplayName: stripPrefix(displayName),
          kind: schema.kind as 'collectionType' | 'singleType',
        };
      })
      .sort((a, b) => a.cleanDisplayName.localeCompare(b.cleanDisplayName));
  },
});
