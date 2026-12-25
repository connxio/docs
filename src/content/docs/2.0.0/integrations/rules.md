---
title: "Rules"
slug: "2.0.0/integrations/rules"
---

Conditional rules can be applied to subintegrations and outbound connections. These rules determine whether each message in the integration should continue or not.

Use [CxMaL](/2.0.0/integrations/cxmal/connxio-macro-language/) macros in your conditions to create expressive rules.

## Condition syntax

* `true` / `false`: Represents boolean values for true and false respectively.

* `>` / `<` / `>=` / `<=`: Comparison operators to evaluate numeric values.

* `==` / `is` / `eq`: Evaluates to true if left and right sides are equal.

* `!=` / `is not`: Evaluates to true if left and right sides are not equal.

* `&&` / `and`: Logical AND operator; evaluates to true if both left and right sides are true.

* `||` / `or`: Logical OR operator; evaluates to true if either left or right side is true.

* `()`: Parentheses can be used to create more complex conditions by altering the order of operations.

## Datatypes

Rules supports datatypes such as numbers, strings, boolean and null values.

### Strings

Strings must be enclosed in single or double quotation marks.

```
'{filename}' == 'myFile'
```
```
"{filename}" == "myFile"
```

### Numbers
Both integer and decimal numbers are supported.
```
{file:myNumber} == 5
```
```
{file:myNumber} > 5.23
```

### Boolean values

Can be used to check boolean values in files, or check the result of other macros.
```
{file:myBoolValue} == true
```

```
('{filename}' == 'myFile') == true
```

### Null values

Can be used to check for null values in files.
```
'{file:myVariable}' == null
```


## Examples

### Check file content

Use the [CxMaL File Macro](/2.0.0/integrations/cxmal/macros/file/) to create conditions based on whats in the file content of the message.

```
'{file:username}' == 'admin'
```


### Using Parentheses

In this example, we use parentheses to ensure that the conditions `(true == true)` and `(5 != 10.5)` are evaluated separately and then combined using the logical AND operator `&&`. This allows for more precise control over the evaluation order and logic of the condition.
```
(true == true) && (5 != 10.5)
```

### Check if array contains a value

Use the [CxMaL File Macro](/2.0.0/integrations/cxmal/macros/file/) in conjunction with the [CxMaL Array Pipe](/2.0.0/integrations/cxmal/pipes/array/) to check if an array contains a value.

```
{file:myArray | array: contains('John')} == true
```

* ```{file:myArray}``` Retrieves the array ```myArray``` from the file
* ```| array:contains('John')``` checks if the array contains the value 'John'.
* The condition evaluates to true if ```'John'``` is present in the array.