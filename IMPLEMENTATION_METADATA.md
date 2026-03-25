# Metadata Upgrade Checklist

## Source Asset Prep
- [x] Confirm source image exists at `/Users/jamalbrown/Downloads/clearelectricpic.jpeg`
- [x] Confirm source image resolution is suitable for social metadata use
- [x] Generate final 1200x630 optimized metadata image in `public/`
- [x] Verify final metadata image loads and reads well at social preview size

## Metadata Implementation
- [x] Confirm metadata defaults are centralized in shared config/components
- [x] Update shared OG/Twitter fallback image to the new photo-derived asset
- [x] Ensure image alt text and dimensions match the final asset
- [x] Ensure `index.html` fallback social metadata points to the final asset

## Schema Updates
- [x] Confirm current schema coverage includes business/site/page/service entities
- [x] Ensure schema image references use the final metadata image asset
- [x] Ensure logo references remain correct and unchanged
- [x] Ensure `sameAs` only includes verified social profiles

## Validation
- [x] Run production build successfully
- [x] Inspect homepage metadata output
- [x] Inspect at least three service/detail routes for inherited social metadata
- [x] Confirm JSON-LD remains valid and consistent after asset updates

## Final Verification
- [x] Confirm no routing, layout, or interaction behavior changed
- [x] Confirm checklist reflects final completed state accurately
