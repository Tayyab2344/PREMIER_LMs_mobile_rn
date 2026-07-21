export class User {
  constructor(json = {}) {
    this.id = json.id || '';
    this.name = json.name || '';
    this.email = json.email || '';
    this.role = json.role || 'student';
    this.isActive = json.isActive ?? true;
    this.phone = json.phone || '';
    this.city = json.city || '';
    this.guardianName = json.guardianName || '';
    this.guardianPhone = json.guardianPhone || '';
    this.collegeName = json.collegeName || '';
    this.address = json.address || '';
    this.CNIC = json.CNIC || '';
    this.degree = json.degree || '';
  }
}

export class Course {
  constructor(json = {}) {
    this.id = json.id || '';
    this.name = json.name || '';
    this.slug = json.slug || '';
    this.description = json.description || '';
    this.thumbnailUrl = json.thumbnailUrl || '';
    this.discountedFee = json.discountedFee || json.fee || 0;
    this.originalFee = json.originalFee || null;
    this.durationMonths = json.durationMonths || 3;
    this.category = json.category || 'Taxation';
    this.rating = json.rating || 4.8;
    this.reviewsCount = json.reviewsCount || 12;
    this.isFeatured = json.isFeatured ?? false;
  }
}

export class LiveClass {
  constructor(json = {}) {
    this.id = json.id || '';
    this.title = json.title || '';
    this.courseName = json.courseName || '';
    this.batchName = json.batchName || '';
    this.classNo = json.classNo || 1;
    this.status = json.status || 'scheduled'; // live, scheduled, completed
    this.startTime = json.startTime ? new Date(json.startTime) : null;
    this.duration = json.duration || 60;
  }
}

export class Recording {
  constructor(json = {}) {
    this.id = json.id || '';
    this.title = json.title || '';
    this.courseName = json.courseName || '';
    this.classNo = json.classNo || 1;
    this.duration = json.duration || 60;
    this.isLocked = json.isLocked ?? false;
  }
}

export class Batch {
  constructor(json = {}) {
    this.id = json.id || '';
    this.name = json.name || '';
    this.status = json.status || 'active';
    this.courseName = json.courseName || '';
  }
}
