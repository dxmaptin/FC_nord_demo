# How to Edit the "Buy a Ticket" Button

Here is a quick guide to updating the big red button in the main hero section.

## 1. To Change the Link (Destination)
**File:** `src/components/Hero.jsx`

1.  Open the file.
2.  Look for **line 33** (approx):
    ```jsx
    <Link to="/tickets" className="btn-primary">
    ```
3.  Change `/tickets` to your desired internal page (e.g., `/shop` or `/matchday`).
    *   *Note:* Since we are using `Link`, this stays within the app (no page reload).

## 2. To Change the Text
The text is handled in two files (one for Danish, one for English).

**For Danish:** `src/locales/da.js`
1.  Find **line 20**:
    ```javascript
    cta: "VI SES PÅ RIGHT TO DREAM PARK ❤️💛"
    ```
2.  Change the text inside the quotes.

**For English:** `src/locales/en.js`
1.  Find **line 20**:
    ```javascript
    cta: "SEE YOU AT RIGHT TO DREAM PARK ❤️💛"
    ```
2.  Change the text inside the quotes.

---
*Save the files, and the website will update automatically!*
