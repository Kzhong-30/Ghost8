const assert = require('node:assert/strict');
const sinon = require('sinon');
const proxy = require('../../../../core/frontend/services/proxy');
const logging = require('@tryghost/logging');

const meta_schema = require('../../../../core/frontend/helpers/meta_schema');
const meta_breadcrumb_list = require('../../../../core/frontend/helpers/meta_breadcrumb_list');

describe('{{meta_schema}} helper', function () {
    let getMetaDataStub;
    let loggingErrorStub;

    beforeEach(function () {
        getMetaDataStub = sinon.stub();
        loggingErrorStub = sinon.stub(logging, 'error');
    });

    afterEach(function () {
        sinon.restore();
    });

    it('should return null when dataRoot is not provided', async function () {
        const result = await meta_schema({});
        assert.equal(result, null);
    });

    it('should return null when options is null', async function () {
        const result = await meta_schema(null);
        assert.equal(result, null);
    });

    it('should return null when options is undefined', async function () {
        const result = await meta_schema(undefined);
        assert.equal(result, null);
    });

    it('should return schema when dataRoot is provided', async function () {
        const testSchema = {
            '@context': 'https://schema.org',
            '@type': 'Article'
        };

        getMetaDataStub.resolves({
            schema: testSchema
        });

        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result = await meta_schema(options);
        assert.deepEqual(result, testSchema);
    });

    it('should return null when schema is not present', async function () {
        getMetaDataStub.resolves({});
        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result = await meta_schema(options);
        assert.equal(result, null);
    });

    it('should log error and return null when getMetaData throws', async function () {
        const testError = new Error('Test error');
        getMetaDataStub.rejects(testError);
        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result = await meta_schema(options);
        assert.equal(result, null);
        assert.ok(loggingErrorStub.calledWith(testError));
    });

    it('should use cached metadata when available', async function () {
        const testSchema = {
            '@context': 'https://schema.org',
            '@type': 'Article'
        };

        const options = {
            data: {
                root: {
                    _locals: {
                        _metaDataCache: {
                            schema: testSchema
                        }
                    }
                }
            }
        };

        const result = await meta_schema(options);
        assert.deepEqual(result, testSchema);
    });

    it('should cache metadata after first call', async function () {
        const testSchema = {
            '@context': 'https://schema.org',
            '@type': 'Article'
        };

        getMetaDataStub.resolves({
            schema: testSchema
        });

        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result1 = await meta_schema(options);
        assert.deepEqual(result1, testSchema);
        assert.deepEqual(options.data.root._locals._metaDataCache.schema, testSchema);

        const result2 = await meta_schema(options);
        assert.deepEqual(result2, testSchema);
        assert.ok(getMetaDataStub.calledOnce);
    });
});

describe('{{meta_breadcrumb_list}} helper', function () {
    let getMetaDataStub;
    let loggingErrorStub;

    beforeEach(function () {
        getMetaDataStub = sinon.stub();
        loggingErrorStub = sinon.stub(logging, 'error');
    });

    afterEach(function () {
        sinon.restore();
    });

    it('should return null when dataRoot is not provided', async function () {
        const result = await meta_breadcrumb_list({});
        assert.equal(result, null);
    });

    it('should return null when options is null', async function () {
        const result = await meta_breadcrumb_list(null);
        assert.equal(result, null);
    });

    it('should return null when options is undefined', async function () {
        const result = await meta_breadcrumb_list(undefined);
        assert.equal(result, null);
    });

    it('should return breadcrumbListSchema when dataRoot is provided', async function () {
        const testBreadcrumbList = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://example.com/'
                }
            ]
        };

        getMetaDataStub.resolves({
            breadcrumbListSchema: testBreadcrumbList
        });

        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result = await meta_breadcrumb_list(options);
        assert.deepEqual(result, testBreadcrumbList);
    });

    it('should return null when breadcrumbListSchema is not present', async function () {
        getMetaDataStub.resolves({});
        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result = await meta_breadcrumb_list(options);
        assert.equal(result, null);
    });

    it('should log error and return null when getMetaData throws', async function () {
        const testError = new Error('Test error');
        getMetaDataStub.rejects(testError);
        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result = await meta_breadcrumb_list(options);
        assert.equal(result, null);
        assert.ok(loggingErrorStub.calledWith(testError));
    });

    it('should use cached metadata when available', async function () {
        const testBreadcrumbList = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList'
        };

        const options = {
            data: {
                root: {
                    _locals: {
                        _metaDataCache: {
                            breadcrumbListSchema: testBreadcrumbList
                        }
                    }
                }
            }
        };

        const result = await meta_breadcrumb_list(options);
        assert.deepEqual(result, testBreadcrumbList);
    });

    it('should cache metadata after first call', async function () {
        const testBreadcrumbList = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList'
        };

        getMetaDataStub.resolves({
            breadcrumbListSchema: testBreadcrumbList
        });

        sinon.stub(proxy.metaData, 'get').value(getMetaDataStub);

        const options = {
            data: {
                root: {
                    _locals: {}
                }
            }
        };

        const result1 = await meta_breadcrumb_list(options);
        assert.deepEqual(result1, testBreadcrumbList);
        assert.deepEqual(options.data.root._locals._metaDataCache.breadcrumbListSchema, testBreadcrumbList);

        const result2 = await meta_breadcrumb_list(options);
        assert.deepEqual(result2, testBreadcrumbList);
        assert.ok(getMetaDataStub.calledOnce);
    });
});
