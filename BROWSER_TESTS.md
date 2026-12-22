# P1 — Required Browser Tests

|Test input or action|Expected output|Actual output|Pass/Fail|Evidence|
|-|-|-|-|-|
|W1, quantity 2, valid name|Accept; total PKR1000|Accepted: wahab — W1 (HTML Basics) × 2. Total: PKR1000|Accepted|**evidence1.png**|
|W2, quantity 1|Reject; no seats|no seats available|rejected|evidence2.png|
|W3, quantity 6|Accept; total PKR4800|accepted pkr=4800|accepted |evidence3.png|
|W3, quantity 7|Reject; above available|7 is above available|rejected|evidence4.png|
|Blank name or quantity 1.5|Reject|quantity must be integar|rejected|evidence5.png|
|Search CSS, category Web|W2 only; sold-out shown|sold out|rejected|evidence6.png|
|Empty quantity|Reject|empty quantity|rejected|evidence7.png|
|Negative quantity|Reject|quantity must be integar|rejected|evidence8.png|
|Nonnumeric input|Reject|input must be numeric|rejected|evidence9.png|

## Responsive \& Usability Checks

* \[ checked] Tested at 375px  with no sideways scrolling and readable text
* \[ checked] Tested at 800px  with no sideways scrolling and readable text
* \[checked ] Tested at 1200px  with no sideways scrolling and readable text
* \[ checked] Keyboard operation verified (Tab, Enter, Space, visible focus)
* \[checked ] Relative paths verified after moving the complete folder

