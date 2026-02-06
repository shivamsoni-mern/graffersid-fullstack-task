import mongoose from 'mongoose';

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    foundedOn: {
      type: Date,
      required: true,
    },
    logo: {
      type: String,
      default: null,
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Auto-generate logo URL 
companySchema.pre('save', function (next) {
  if (!this.logo) {
    const encodedName = encodeURIComponent(this.name);
    this.logo = `https://ui-avatars.com/api/?name=${encodedName}&background=random&color=FFFFFF&size=128`;
  }
  next();
});

export const Company = mongoose.model('Company', companySchema);
