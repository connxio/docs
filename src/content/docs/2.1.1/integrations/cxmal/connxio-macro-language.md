---
title: "Connxio Macro Language"
slug: "2.1.1/integrations/cxmal/connxio-macro-language"
---

Connxio Macro Language (CxMaL) is a domain-specific language designed for accessing and manipulating data within integrations running on the Connxio platform.

At various stages through Connxio you can use CxMaL to access metadata and message content to enrich everything from URL's to file names and logging options.


### Quick reference

| Macro | Description | Variable value | Usage |
| --- | --- | --- | --- |
| [filename](/2.1.1/integrations/cxmal/macros/filename/) | Replaced with the name of the file if available, if not then defaults to empty string. Does not include the extension. | myfilename.txt | `http://www.myapi.com/{filename}` <br/>  becomes `http://www.myapi.com/myfilename` |
| [guid](/2.1.1/integrations/cxmal/macros/guid/) | Replaced with totally random GUID | 4ec6cc49-6d66-4a2a-b0ac-c5ab942cbdab | `http://www.myapi.com/{guid}` <br/>  becomes `http://www.myapi.com/4ec6cc49-6d66-4a2a-b0ac-c5ab942cbdab` |
| [interchange](/2.1.1/integrations/cxmal/macros/interchange/) | Replaced with the interchange id that is either generated as a guid when the message hits Connxio or specified by the customer on entry | myid-1 | `http://www.myapi.com/{interchange}` <br/> becomes `http://www.myapi.com/myid-1` |
| [file](/2.1.1/integrations/cxmal/macros/file/) | Searches the file for the hierarchy specified after the "file:" keyword e.g. `{file:rootNode.secondsNode.thirdNode}`. This works for JSON and XML. In json you can also specify arrays using the bracket syntax like this; `{file:rootNode.array[0].node}` | See example json and xml above | JSON: `http://www.myapi.com/{file:node1.array[1].element2}` <br/>  becomes `http://www.myapi.com/Value2` <br/> <br/> XML: `http://www.myapi.com/{file:note.heading}` <br/>  becomes `http://www.myapi.com/integration`
| [metadata](/2.1.1/integrations/cxmal/macros/metadata/) | Accesses metadata, which is essentially a JSON object which can be accessed in the same way as JSON files as described above e.g. `{metadata:rootNode.secondNode.thirdNode}`. | See *Metadata* structure [here](/2.1.1/integrations/metadata/) | `http://www.myapi.com/{metadata:InboundFileName}` <br/>  becomes `http://www.myapi.com/filename` |
| [statusevent](/2.1.1/integrations/cxmal/macros/statusevent/) | Accesses statusevent, which is essentially a JSON object which can be accessed in the same way as JSON files as described above e.g. `{statusevent:rootNode.secondNode.thirdNode}`. | See *Statusevent* structure [here](/2.1.1/integrations/cxmal/macros/statusevent/) | `http://www.myapi.com/error?code={statusevent:error.errorcode}` <br/>  becomes `http://www.myapi.com/error?code=551` |
| [datacollection](/2.1.1/integrations/cxmal/macros/datacollection/) | Access the data collection key/value set. This set is populated by the [datacollection transformation](/2.1.1/integrations/transformation/data-collection/). Use the key set in the configured data collection to select the corresponding value. If the value is JSON parsable you can add the "#json" suffix to target JSON nodes. | Key is "mykey" and value is the example JSON file above. | `http://www.myapi.com/{datacollection#json:mykey.node1.array[1].element1}` becomes `http://www.myapi.com/value1` |
| [userdefinedproperties](/2.1.1/integrations/cxmal/macros/userdefinedproperties/) | Access the user-defined properties key/value set. This set is populated from within [code mapping](/2.1.1/integrations/transformation/code-components/). Use the key set from within the code mapping to select the corresponding value. If the value is JSON parsable you can add the "#json" suffix to target JSON nodes. | Key is "mykey" and value is the example JSON file above. | `http://www.myapi.com/{userdefinedproperties#json:mykey.node1.array[1].element1}` becomes `http://www.myapi.com/value1` |
| [date](/2.1.1/integrations/cxmal/macros/date/) | Replaced with the current UTC datetime. This macro also support several methods: <br /> SetCstZone(string cstZone) <br /> AddSeconds(int secondsToAdd) <br /> AddMinutes(int minutesToAdd) <br /> AddHours(int houresToAdd) <br /> AddDays(int daysToAdd) <br /> AddMonths(monthsToAdd) <br /> AddYears(int yearsToAdd). <br /><br /><code>Tips: Use the [date pipe](#pipes) in order to format the output date.</code> | 2022-06-10T08:24:35.2408329Z | `http://www.myapi.com/getbydate?date={date.SetCstZone(Central Europe Standard Time).AddDays(1)}` <br/>  becomes `http://www.myapi.com/getbydate?date=2022-06-11T10:33:19.6029842` |

### Pipes

The pipes are used to perform some kind of action based on the output of the macro statement, like formatting or error handling. To use a pipe operator, add an '|' after the macro statement followed by the desired pipe action.

| Pipe | Description | Usage |
| --- | --- | --- |
| [date](/2.1.1/integrations/cxmal/pipes/date/) | Formats the value output from the macro statement as a date. The date pipe accepts [standard](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-date-and-time-format-strings) and [custom](https://docs.microsoft.com/en-us/dotnet/standard/base-types/custom-date-and-time-format-strings) date and time formats strings | Macro output value: <code>2022-06-11T12:15:55.9695313</code> <br /> pipe <code>\| date: dd.MM.yyyy HH.mm.ss</code> <br /> becomes <code>11.06.2022 12.15.55</code> |
| [string](/2.1.1/integrations/cxmal/pipes/string/) | Formats sting values. Supported methods are: <br /> toLower <br /> toUpper| Macro output value: <code>My Output String</code> <br /> pipe <code>\| string: toUpper</code> <br /> becomes <code>MY OUTPUT STRING</code> |
| [array](/2.1.1/integrations/cxmal/pipes/array/) | Array opperations. Supported methods are: <br /> contains <br /> notContains | <code> file:myArray \| array: contains(5)</code> becomes <code>true</code> or <code>false</code> |

#### Error handling with pipes

These pipes can be used to handle errors that could occur during macro execution. Only the first valid error handling pipe is executed during an error. All other pipes gets skipped if an error handling pipe gets triggered.

| Pipe | Description | Usage |
| --- | --- | --- |
| [error](/2.1.1/integrations/cxmal/pipes/error/) | A generic error handling pipe that handles all errors during macro execution. This pipe is only triggered if an error occured. | <code> \| error: ignore</code>: Ignores the macro statement and leaves it untouched. <br /> <code>\| error: remove</code>: Removes the failing macro statement. <br /> <code>\| error: terminate</code>: Terminates the integration process. <br /> <code>\| error: fallback My value</code> will yield the result <code> My value</code> if the macro statement fails.|
| [null](/2.1.1/integrations/cxmal/pipes/null/) | Only handles errors specifically related to null references. Other errors will not trigger this pipe. | <code> \| null: ignore</code>: Ignores the macro statement and leaves it untouched. <br /> <code>\| null: remove</code>: Removes the failing macro statement. <br /> <code>\| null: terminate</code>: Terminates the integration process. <br /> <code>\| null: fallback My value</code> will yield the result <code> My value</code> if the macro statement results in a null error.|

### Pipe chaining

The following example uses three pipes. These pipes are executed in order, depending on the result of the macro.

```
{file:myVariable | null: fallback myDefaultValue | error: terminate | string: toUpper} 
```

* If `myVariable` resolved to null, then the null pipe would trigger. The final result would become `myDefaultvalue`. 

* If there was an error reading the file, then the null pipe would not trigger. The next pipe here is the error pipe, which would then trigger and cause that specifig message in the integration to stop.

* If no error occured, then the value in `myVariable` would be retrieved. The last pipe would then trigger and execute the `string: toUpper` method on the macro result.


## Use cases

CxMaL can be used in various ways to simulate orchestration or to dynamically change endpoints or addresses. Following is a list of where CxMaL can be used:

### Inbound adapters

#### REST Fetch

You can use CxMaL on the [inbound REST adapter](/2.1.1/integrations/adapters/inbound/rest/) URL field like shown below.

![img](https://cmhpictsa.blob.core.windows.net/pictures/Http%20Inbound%20Variable%20Incection.PNG?sv=2020-04-08&st=2021-09-19T11%3A02%3A00Z&se=2037-10-20T11%3A02%3A00Z&sr=b&sp=r&sig=rfVbo%2BwsjzX7XfQqp09vLfCqutI3riI1X1a0oEgOjsQ%3D)

However, since most of the macros don't make sense so early in the pipeline, only metadata actually works. An example can be seen above.

### Data collection

[Data collection](/2.1.1/integrations/transformation/data-collection/) supports all forms of CxMaL. Below you can see a pretty complex example that calculates the route based on the file and the [InterchangeId](/2.1.1/getting-started/core-concepts/).

![img](https://cmhpictsa.blob.core.windows.net/pictures/Datacollection%20variable%20replacement.PNG?sv=2020-04-08&st=2021-09-19T11%3A12%3A00Z&se=2040-10-20T11%3A12%3A00Z&sr=b&sp=r&sig=2gUVxSSnsXFWskM5v9tr56kzv4OG6iBdmG9v%2FYG3r1c%3D)

### Logging

You can use CxMaL to change the log events to use custom values. The following fields support CxMaL:

- The webhook URL
- Transaction Tag

![img](https://cmhpictsa.blob.core.windows.net/pictures/Logging%20variable%20replacement.PNG?sv=2020-04-08&st=2021-09-19T11%3A39%3A00Z&se=2040-10-20T11%3A39%3A00Z&sr=b&sp=r&sig=IhzISXiKkcu5SWfEr3Wa0ShXRtMrTuKsMv0U7NhzPFE%3D)

### Outbound adapters

#### Azure Storage

Blob and azure file outbound adapters support CxMaL on the outbound blob and file name:

![img](https://cmhpictsa.blob.core.windows.net/pictures/Azure%20storage%20variable%20replacement.PNG?sv=2020-04-08&st=2021-09-20T08%3A21%3A00Z&se=2040-10-21T08%3A21%3A00Z&sr=b&sp=r&sig=d%2FLLapJMSUoE0botbQz02jlv46IaHwqxL4gaN5YMeWI%3D)

#### REST Push

This functions the same way as the [outbound REST adapter](#rest-fetch), but on outbound you have access to all file and data-collection variables as well.

#### SFTP Push

CxMaL can be used on the output file name like this:

![img](https://cmhpictsa.blob.core.windows.net/pictures/SFTP%20out%20variable%20replacement.PNG?sv=2020-04-08&st=2021-09-20T08%3A28%3A00Z&se=2040-10-21T08%3A28%3A00Z&sr=b&sp=r&sig=AH%2FsrgpSvKhMF2FWhM%2FxylxjgEr69trGsnwGW43as1w%3D)
