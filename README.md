rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // ===============================================================
    // Assumed Data Model
    // ===============================================================
    //
    // Collection: paintings
    // Document ID: auto-generated
    // Fields:
    //   - title: string (required, <100 chars)
    //   - artist: string (required, <100 chars)
    //   - price: number (required, >=0)
    //   - category: string (required, enum: ['Abstract', 'Portrait', 'Landscape', 'Modern'])
    //   - imageUrls: list (required, <10 items, each string)
    //   - description: string (required, <2000 chars)
    //
    // ===============================================================

    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isAdmin() {
      return isAuthenticated() &&
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin' ||
          (request.auth.token.email == "franklinemose19@gmail.com" && request.auth.token.email_verified == true));
    }

    // Painting validation
    function isValidPainting(data) {
      return data.keys().hasAll(['title', 'artist', 'price', 'category', 'imageUrls', 'description']) &&
             data.keys().hasOnly(['title', 'artist', 'price', 'category', 'imageUrls', 'description']) &&
             data.title is string && data.title.size() > 0 && data.title.size() < 100 &&
             data.artist is string && data.artist.size() > 0 && data.artist.size() < 100 &&
             data.price is number && data.price >= 0 &&
             data.category in ['Abstract', 'Portrait', 'Landscape', 'Modern'] &&
             data.imageUrls is list && data.imageUrls.size() > 0 && data.imageUrls.size() < 10 &&
             data.description is string && data.description.size() > 0 && data.description.size() < 2000;
    }

    match /paintings/{paintingId} {
      allow read: if true; // Publicly readable
      allow create, update, delete: if isAdmin() && isValidPainting(request.resource.data);
    }

    match /orders/{orderId} {
      allow read, write: if isAdmin();
    }
  }
}
