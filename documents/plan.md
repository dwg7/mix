# Plan

## Goal

Bring official topographic data from many countries into one map,
with one core schema and one display style.

## Steps

1. **Yozora schema, first version**
   Fix the planes and their order. Keep it small.

2. **bvmap**
   Define transcoding. Transcode bvmap to the yozora schema.
   Draw the result in nightsky and starlight styles.
   bvmap is the reference the schema was drawn from.

3. **Overture**
   Transcode Overture to the yozora schema.
   Draw the result in nightsky and starlight styles.

4. **Estonia ETAK**
   Transcode ETAK to the yozora schema.
   Draw the result in nightsky and starlight styles.

5. **Review and iterate**
   Review at scale. Fix the schema where the three sources
   do not fit. Repeat.

## Open questions

- Plane names and order (zone, contour, stream, boundary,
  transport, building, utility-structure, label)
- Transport: rail above road, or road above rail?
- Building above transport, or transport above building?
- Boundary position, and the national border exception
- How much of the label plane is common across countries
