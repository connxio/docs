---
title: "Metadata macro"
slug: "2.1.1/integrations/cxmal/macros/metadata"
---

Used to access data stored in metadata. This is a json object attached to each message in an integration. 

For more information about the available data within this object, refer to the [Metadata](/2.1.1/integrations/metadata/) documentation.

## Example

#### Input
```
{metadata:InboundFileName}
```

#### Output
```
myFileName
```