# Secure Electro Controls — corrected source package

## What is included

- `index.html` — customer product catalogue, search/category filtering, persistent requirement list, customer details, Firestore order creation and WhatsApp hand-off.
- `admin.html` — Firebase sign-in, product create/edit/delete, batched product import, order management, quotation creation/history and WhatsApp quotation hand-off.
- `config.js` — existing Firebase project settings, shop details and shared categories. `Hardware` was added because it is already used by products in `products.json`.
- `products.json` — original product data preserved without changing product IDs, names, prices or image paths.
- `style.css` — responsive shared styling.

## Important: Firebase security is not optional

The uploaded source files did not include Firestore Security Rules or proof of Firebase custom admin claims. A browser-side login is not an authorization boundary. Before publishing this version, set a custom claim `admin: true` only on the intended administrator account using a trusted server/Admin SDK environment. Never put service-account credentials in this website.

Example Firestore Rules to adapt and deploy in Firebase Console > Firestore Database > Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null && request.auth.token.admin == true;
    }

    match /products/{productId} {
      allow read: if true;
      allow create, update, delete: if isAdmin();
    }
    match /prices/{productId} {
      allow read, write: if isAdmin();
    }
    match /orders/{orderId} {
      allow create: if request.resource.data.keys().hasAll(['name','phone','address','items','status','createdAt'])
        && request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.name.size() <= 90
        && request.resource.data.phone is string
        && request.resource.data.phone.size() >= 10
        && request.resource.data.phone.size() <= 18
        && request.resource.data.address is string
        && request.resource.data.address.size() <= 450
        && request.resource.data.items is list
        && request.resource.data.items.size() > 0
        && request.resource.data.items.size() <= 100
        && request.resource.data.status == 'New';
      allow read, update, delete: if isAdmin();
    }
    match /quotations/{quotationId} {
      allow read, create, update, delete: if isAdmin();
    }
  }
}
```

These are a starting point, not a substitute for testing your exact production flows. The rules validate order shape and limit list size; consider adding stricter per-item validation and App Check before launch. Do not deploy until you have confirmed the custom claim exists on the intended admin user and tested customer and admin access separately.

## Existing Firebase data compatibility

- The website continues to use the existing `products`, `prices`, and `orders` collections.
- New quotation records are written to a new `quotations` collection. Existing orders are not migrated or deleted.
- Order status is added/updated as `New`, `Processing`, or `Quotation Sent`.
- Product imports retain existing product IDs. The import now handles zero-valued prices and uses batches.
- Customer catalogue does not display internal rates; rates are used by the admin to prepare quotations.
- Cart state is stored in browser `localStorage`; it is not shared across devices.

## Tax and quotation note

CGST and SGST default to 0% on each order. The admin must enter the applicable rates after checking the product's actual GST classification. This package does not assume a GST slab. The quotation is saved before WhatsApp is opened; the WhatsApp hand-off itself cannot prove delivery or customer receipt.

## Image storage note

The previous project stores resized image data in Firestore product documents. This package preserves that existing behaviour for compatibility. For a larger catalogue, move images to Firebase Storage and store download URLs in Firestore. That requires enabling Storage and confirming the project's bucket and Storage Rules, which were not present in the uploaded source files.

## Deployment checklist

1. Back up the current Firestore data and current website files.
2. Confirm Firebase Authentication email/password sign-in is enabled.
3. Assign `admin: true` custom claim only to the correct admin account.
4. Adapt, deploy and test Firestore Rules. Confirm a normal customer cannot read `prices`, read orders, or write products/quotations.
5. Upload all five files to the same hosting directory. Keep the existing `images/` directory because product image paths refer to it.
6. Test customer order submission, refresh persistence, admin product edits/import, quotation saving and WhatsApp hand-off.
7. Confirm tax settings and business details before sending real quotations.

## Not included / not verified

No Firebase Console access, live Firestore Rules, Storage bucket, hosting configuration, or image directory was supplied. The code has not been tested against the live Firebase project. The package preserves image paths, but the corresponding image files must be present on hosting.
