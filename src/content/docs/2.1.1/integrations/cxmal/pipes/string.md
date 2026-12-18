---
title: "String pipe"
slug: "2.1.1/integrations/cxmal/pipes/string"
---

Use the string pipe to transform a macro output to lowercase or uppercase.

## Example: toUpper

Filename is `MyFile.txt`

#### Input
```
{filename | string: toUpper}
```

#### Output
```
MYFILE
```

## Example: toLower

Filename is `MyFile.txt`

#### Input
```
{filename | string: toLower}
```

#### Output
```
myfile
```