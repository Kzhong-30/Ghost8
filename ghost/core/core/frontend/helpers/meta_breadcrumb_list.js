const { metaData } = require("../services/proxy");
const logging = require("@tryghost/logging");

const getMetaData = metaData.get;

module.exports = async function meta_breadcrumb_list(options) {
    const dataRoot = options?.data?.root;

    if (!dataRoot) {
        return null;
    }

    try {
        let meta;
        if (dataRoot._locals && dataRoot._locals._metaDataCache) {
            meta = dataRoot._locals._metaDataCache;
        } else {
            meta = await getMetaData(dataRoot, dataRoot);
            if (dataRoot._locals) {
                dataRoot._locals._metaDataCache = meta;
            }
        }
        return meta.breadcrumbListSchema || null;
    } catch (error) {
        logging.error(error);
        return null;
    }
};

module.exports.async = true;
