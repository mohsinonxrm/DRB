// #region DRB.Xrm
/**
 * Xrm - Get Xrm Object
 */
DRB.Xrm.GetXrmObject = function () {
    try {
        if (typeof parent !== "undefined") { return parent.Xrm; } else { return undefined; }
    } catch { return undefined; }
}

/**
 * Xrm - Is XTB Mode
 */
DRB.Xrm.IsXTBMode = function () {
    return DRB.Settings.XTBContext;
}

/**
 * Xrm - Is BE Mode
 */
DRB.Xrm.IsBEMode = function () {
    return DRB.Settings.BEContext;
}

/**
 * Xrm - Is JWT Mode
 */
DRB.Xrm.IsJWTMode = function () {
    return DRB.Settings.JWTContext;
}

/**
 * Xrm - Is DVDT Mode
 */
DRB.Xrm.IsDVDTMode = function () {
    return DRB.Settings.DVDTContext;
}

/**
 * Xrm - Is PPTB Mode
 */
DRB.Xrm.IsPPTBMode = function () {
    var isPPTB = DRB.Settings.PPTBContext === true;
    if (isPPTB) {
        console.log('[DRB] Running in PPTB Mode');
    }
    return isPPTB;
}

/**
 * Xrm - Is Demo Mode
 */
DRB.Xrm.IsDemoMode = function () {
    if (DRB.Xrm.IsXTBMode() || DRB.Xrm.IsBEMode() || DRB.Xrm.IsJWTMode() || DRB.Xrm.IsDVDTMode() || DRB.Xrm.IsPPTBMode()) { return false; }
    return typeof DRB.Xrm.GetXrmObject() === "undefined";
}

/**
 * Xrm - Is Instance Mode
 */
DRB.Xrm.IsInstanceMode = function () {
    if (DRB.Xrm.IsXTBMode() || DRB.Xrm.IsBEMode() || DRB.Xrm.IsJWTMode() || DRB.Xrm.IsDVDTMode() || DRB.Xrm.IsPPTBMode() || DRB.Xrm.IsDemoMode()) { return false; }
    return typeof DRB.Xrm.GetXrmObject() !== "undefined";
}

/**
 * Xrm - Get Client Url
 */
DRB.Xrm.GetClientUrl = function () {
    if (DRB.Xrm.IsXTBMode()) { return DRB.Settings.XTBUrl; }
    if (DRB.Xrm.IsBEMode()) { return DRB.Settings.BEUrl; }
    if (DRB.Xrm.IsJWTMode()) { return DRB.Settings.JWTUrl; }
    if (DRB.Xrm.IsDVDTMode()) { return DRB.Settings.DVDTUrl; }
    if (DRB.Xrm.IsPPTBMode()) { return DRB.Settings.PPTBUrl; }
    if (DRB.Xrm.IsInstanceMode()) { return DRB.Xrm.GetXrmObject().Utility.getGlobalContext().getClientUrl(); }
    if (DRB.Xrm.IsDemoMode()) { return "https://democall"; }
}

/**
 * Xrm - Get Context
 */
DRB.Xrm.GetContext = function () {
    var context = "Demo";
    if (DRB.Xrm.IsXTBMode() || DRB.Xrm.IsBEMode() || DRB.Xrm.IsJWTMode() || DRB.Xrm.IsDVDTMode() || DRB.Xrm.IsPPTBMode() || DRB.Xrm.IsInstanceMode()) { context = DRB.Xrm.GetClientUrl(); }
    return "<small>(" + context + ")</small>";
}

/**
 * Xrm - Get Metadata Url
 */
DRB.Xrm.GetMetadataUrl = function () {
    return DRB.Xrm.GetClientUrl() + "/api/data/v9.0/$metadata";
}

/**
 * Xrm - Get Current Access Token
 */
DRB.Xrm.GetCurrentAccessToken = function () {
    var token = "";
    if (DRB.Xrm.IsXTBMode()) { token = DRB.Settings.XTBToken; }
    if (DRB.Xrm.IsBEMode()) { token = DRB.Settings.BEToken; }
    if (DRB.Xrm.IsJWTMode()) { token = DRB.Settings.JWTToken; }
    if (DRB.Xrm.IsDVDTMode()) { token = DRB.Settings.DVDTToken; }
    if (DRB.Xrm.IsPPTBMode()) { token = "" ; } // PPTB handles auth internally
    if (DRB.Xrm.IsDemoMode()) { token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJEUkIiLCJpYXQiOjE2NDA5OTUyMDAsImV4cCI6MTY0MDk5NTIwMCwiYXVkIjoiaHR0cHM6Ly9kZW1vY2FsbCIsInN1YiI6IkRSQiJ9.niwjJ3XiFvsJkisbrcT7P27NK9v1ZfICpw5ITHP1mHo"; }
    return token;
}

/**
 * Xrm - Get Version
 */
DRB.Xrm.GetVersion = function () {
    var currentVersion = "";
    if (DRB.Xrm.IsXTBMode()) { currentVersion = DRB.Settings.XTBVersion; }
    if (DRB.Xrm.IsBEMode()) { currentVersion = DRB.Settings.BEVersion; }
    if (DRB.Xrm.IsJWTMode()) { currentVersion = DRB.Settings.JWTVersion; }
    if (DRB.Xrm.IsDVDTMode()) { currentVersion = DRB.Settings.DVDTVersion; }
    if (DRB.Xrm.IsPPTBMode()) { currentVersion = DRB.Settings.PPTBVersion; }
    if (DRB.Xrm.IsInstanceMode()) { currentVersion = DRB.Xrm.GetXrmObject().Utility.getGlobalContext().getVersion(); }
    if (DRB.Xrm.IsDemoMode()) { currentVersion = "9.1.0.0"; }

    if (!DRB.Utilities.HasValue(currentVersion)) { return ""; }
    var versionArray = currentVersion.split(".");
    if (versionArray.length < 2) { return ""; }
    return versionArray[0] + "." + versionArray[1];
}

/**
 * Xrm - Retrieve
 * @param {string} entitySetName Entity Set Name
 * @param {string} filters Filters
 */
DRB.Xrm.Retrieve = function (entitySetName, filters) {
    // PPTB Mode: Use dataverseAPI
    if (DRB.Xrm.IsPPTBMode()) {
        // Convert native Promise to jQuery Deferred for compatibility
        return DRB.Xrm.PromiseToDeferred(DRB.Xrm.RetrieveUsingDataverseAPI(entitySetName, filters));
    }

    var retrieveUrl = encodeURI(DRB.Xrm.GetClientUrl() + "/api/data/v9.0/" + entitySetName + "?" + filters);

    if (!DRB.Xrm.IsDemoMode()) {
        var token = DRB.Xrm.GetCurrentAccessToken();
        return $.ajax({
            type: "GET",
            contentType: "application/json; charset=utf-8",
            datatype: "json",
            async: true,
            beforeSend: function (xhr) {
                xhr.setRequestHeader("OData-MaxVersion", "4.0");
                xhr.setRequestHeader("OData-Version", "4.0");
                xhr.setRequestHeader("Accept", "application/json");
                xhr.setRequestHeader("Prefer", "odata.include-annotations=\"*\"");
                if (DRB.Utilities.HasValue(token)) { xhr.setRequestHeader("Authorization", "Bearer " + token); }
            },
            url: retrieveUrl
        });
    }

    if (DRB.Xrm.IsDemoMode()) { return $.when(DRB.Xrm.GetDemoData(entitySetName, filters)); }
}

/**
 * Xrm - Retrieve Batch
 * @param {any[]} queries Queries
 */
DRB.Xrm.RetrieveBatch = function (queries) {
    // PPTB Mode: Execute queries in parallel using dataverseAPI
    if (DRB.Xrm.IsPPTBMode()) {
        // Convert native Promise to jQuery Deferred for compatibility
        return DRB.Xrm.PromiseToDeferred(DRB.Xrm.RetrieveBatchUsingDataverseAPI(queries));
    }

    var batchDescription = "batch_" + DRB.Utilities.GenerateGuid();
    var data = [];
    queries.forEach(function (query) {
        var retrieveUrl = DRB.Xrm.GetClientUrl() + "/api/data/v9.0/" + query.EntitySetName + "?" + query.Filters;
        data.push("--" + batchDescription);
        data.push("Content-Type: application/http");
        data.push("Content-Transfer-Encoding: binary");
        data.push("");
        data.push("GET " + retrieveUrl + " HTTP/1.1");
        data.push("Content-Type: application/json");
        data.push("OData-Version: 4.0");
        data.push("OData-MaxVersion: 4.0");
        data.push("Prefer: odata.include-annotations=\"*\"");
        data.push("");
    });
    data.push("--" + batchDescription + "--");
    var payload = data.join("\r\n");

    if (!DRB.Xrm.IsDemoMode()) {
        var token = DRB.Xrm.GetCurrentAccessToken();
        return $.ajax({
            method: "POST",
            data: payload,
            async: true,
            beforeSend: function (xhr) {
                xhr.setRequestHeader("Content-Type", "multipart/mixed;boundary=" + batchDescription);
                xhr.setRequestHeader("OData-MaxVersion", "4.0");
                xhr.setRequestHeader("OData-Version", "4.0");
                xhr.setRequestHeader("Accept", "application/json");
                if (DRB.Utilities.HasValue(token)) { xhr.setRequestHeader("Authorization", "Bearer " + token); }
            },
            url: DRB.Xrm.GetClientUrl() + "/api/data/v9.0/$batch"
        });
    }

    if (DRB.Xrm.IsDemoMode()) { return $.when(DRB.Xrm.GetDemoDataBatch(queries)); }
}

/**
 * Xrm - Retrieve Batches
 * @param {any[]} batchedQueries Batched Queries
 */
DRB.Xrm.RetrieveBatches = function (batchedQueries) {
    var xrmCalls = [];
    batchedQueries.forEach(function (batchedQuery) {
        var queries = [];
        batchedQuery.forEach(function (query) { queries.push(query); });
        xrmCalls.push(DRB.Xrm.RetrieveBatch(queries));
    });
    return $.when.apply($, xrmCalls);
}

/**
 * Xrm - Retrieve Metadata
 * Get $metadata content (XML)
 */
DRB.Xrm.RetrieveMetadata = function () {
    if (!DRB.Xrm.IsDemoMode()) {
        var token = DRB.Xrm.GetCurrentAccessToken();
        return $.ajax({
            type: "GET",
            datatype: "xml",
            async: true,
            beforeSend: function (xhr) {
                if (DRB.Utilities.HasValue(token)) { xhr.setRequestHeader("Authorization", "Bearer " + token); }
            },
            url: DRB.Xrm.GetMetadataUrl()
        });
    }

    if (DRB.Xrm.IsDemoMode()) { return $.when(DRB.Xrm.GetDemoMetadata()); }
}

/**
 * Xrm - Get Server Version
 * @param {string} serverUrl Server Url
 * @param {string} token Token
 */
DRB.Xrm.GetServerVersion = function (serverUrl, token) {
    return $.ajax({
        type: "GET",
        contentType: "application/json; charset=utf-8",
        datatype: "json",
        async: true,
        beforeSend: function (xhr) {
            xhr.setRequestHeader("OData-MaxVersion", "4.0");
            xhr.setRequestHeader("OData-Version", "4.0");
            xhr.setRequestHeader("Accept", "application/json");
            xhr.setRequestHeader("Authorization", "Bearer " + token);
        },
        url: serverUrl + "/api/data/v9.0/RetrieveVersion()"
    });
}

/**
 * Xrm - Parse OData Filters
 * @param {string} filters OData query string
 * @returns {object} Parsed options object
 */
DRB.Xrm.ParseODataFilters = function (filters) {
    var options = {};
    if (!DRB.Utilities.HasValue(filters)) { return options; }
    
    // Parse $select
    var selectMatch = filters.match(/\$select=([^&]*)/);
    if (selectMatch) {
        options.select = selectMatch[1].split(',');
    }
    
    // Parse $filter
    var filterMatch = filters.match(/\$filter=([^&]*)/);
    if (filterMatch) {
        options.filter = decodeURIComponent(filterMatch[1]);
    }
    
    // Parse $expand
    var expandMatch = filters.match(/\$expand=([^&]*)/);
    if (expandMatch) {
        options.expand = decodeURIComponent(expandMatch[1]);
    }
    
    // Parse $orderby
    var orderByMatch = filters.match(/\$orderby=([^&]*)/);
    if (orderByMatch) {
        options.orderBy = decodeURIComponent(orderByMatch[1]).split(',');
    }
    
    // Parse $top
    var topMatch = filters.match(/\$top=(\d+)/);
    if (topMatch) {
        options.top = parseInt(topMatch[1], 10);
    }
    
    return options;
}

/**
 * Xrm - Convert Promise to jQuery Deferred
 * @param {Promise} promise Native Promise
 */
DRB.Xrm.PromiseToDeferred = function (promise) {
    var deferred = $.Deferred();
    promise.then(
        function(result) { deferred.resolve(result); },
        function(error) { deferred.reject(error); }
    );
    return deferred.promise();
}

/**
 * Xrm - Retrieve Using Dataverse API (PPTB Mode)
 * @param {string} entitySetName Entity Set Name
 * @param {string} filters OData Filters
 */
DRB.Xrm.RetrieveUsingDataverseAPI = async function (entitySetName, filters) {
    console.log('[DRB-PPTB] RetrieveUsingDataverseAPI called');
    console.log('[DRB-PPTB] EntitySetName:', entitySetName);
    console.log('[DRB-PPTB] Filters:', filters);
    
    try {
        // Special handling for EntityDefinitions metadata
        if (entitySetName === "EntityDefinitions") {
            console.log('[DRB-PPTB] Fetching EntityDefinitions metadata...');
            var metadata = await window.dataverseAPI.getAllEntitiesMetadata();
            console.log('[DRB-PPTB] Metadata retrieved:', metadata);
            // Transform to match expected format
            return { value: metadata };
        }
        
        // Check if it's a FetchXML query
        if (filters.indexOf("fetchXml=") === 0) {
            var fetchXml = decodeURIComponent(filters.substring(9));
            console.log('[DRB-PPTB] Executing FetchXML query:', fetchXml);
            var result = await window.dataverseAPI.fetchXmlQuery(fetchXml);
            console.log('[DRB-PPTB] FetchXML result:', result);
            return result;
        }
        
        // Parse OData filters
        var options = DRB.Xrm.ParseODataFilters(filters);
        console.log('[DRB-PPTB] Parsed options:', options);
        
        // Convert entity set name to logical name by removing trailing 's'
        // This is a simplified approach - ideally we'd use metadata
        var entityName = entitySetName;
        if (entitySetName.endsWith("ies")) {
            entityName = entitySetName.slice(0, -3) + "y";
        } else if (entitySetName.endsWith("ses") || entitySetName.endsWith("xes") || entitySetName.endsWith("zes")) {
            entityName = entitySetName.slice(0, -2);
        } else if (entitySetName.endsWith("s") && !entitySetName.endsWith("ss")) {
            entityName = entitySetName.slice(0, -1);
        }
        console.log('[DRB-PPTB] Entity name (singular):', entityName);
        
        // Try to use retrieveMultiple, but catch errors and fall back to the entity set name
        try {
            console.log('[DRB-PPTB] Calling dataverseAPI.retrieveMultiple...');
            var data = await window.dataverseAPI.retrieveMultiple(entityName, options);
            console.log('[DRB-PPTB] Data retrieved:', data);
            return data;
        } catch (firstError) {
            console.warn('[DRB-PPTB] First attempt failed, trying with entity set name:', firstError.message);
            // Try with the original entity set name
            try {
                var data2 = await window.dataverseAPI.retrieveMultiple(entitySetName, options);
                console.log('[DRB-PPTB] Data retrieved with entity set name:', data2);
                return data2;
            } catch (secondError) {
                console.error('[DRB-PPTB] Both attempts failed');
                throw firstError; // Throw the original error
            }
        }
    } catch (error) {
        console.error("[DRB-PPTB] Retrieve Error:", error);
        throw error;
    }
}

/**
 * Xrm - Retrieve Batch Using Dataverse API (PPTB Mode)
 * @param {any[]} queries Array of queries
 */
DRB.Xrm.RetrieveBatchUsingDataverseAPI = async function (queries) {
    console.log('[DRB-PPTB] RetrieveBatchUsingDataverseAPI called');
    console.log('[DRB-PPTB] Number of queries:', queries.length);
    console.log('[DRB-PPTB] Queries:', queries);
    
    try {
        // Execute all queries in parallel
        var promises = queries.map(function (query) {
            return DRB.Xrm.RetrieveUsingDataverseAPI(query.EntitySetName, query.Filters);
        });
        
        console.log('[DRB-PPTB] Executing', promises.length, 'queries in parallel...');
        var results = await Promise.all(promises);
        console.log('[DRB-PPTB] Batch results:', results);
        
        // Format results to match batch response format
        var batchResponse = {
            responses: results.map(function (result, index) {
                return {
                    status: 200,
                    headers: {},
                    body: result
                };
            })
        };
        
        console.log('[DRB-PPTB] Formatted batch response:', batchResponse);
        return batchResponse;
    } catch (error) {
        console.error("[DRB-PPTB] Batch Retrieve Error:", error);
        throw error;
    }
}
// #endregion