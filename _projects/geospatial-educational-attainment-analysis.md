---
layout: page
title: "Geospatial Analysis and Animated Visualization of Educational Attainment"
description: "R-based Census data acquisition, spatial sampling and animated dot-density maps of educational attainment in St. Lawrence County, New York."
importance: 11
img: assets/img/projects/educational-attainment/educational-attainment-static-map.png
category: "Applied Mathematics & Data Science"
published: true
case_study_status: published_sanitized_historical_case
project_status: completed
project_type: academic
project_date: "2020-11"
modernization_status: in_progress
release_status: sanitized_website_only
repository_secured: false
---

## Overview

This November 2020 academic project explores educational attainment in **St. Lawrence County, New York**, through dot-density mapping and animation. It combines public Census estimates with geospatial processing in R. The maps are descriptive visualizations, not predictive models or evidence of independent annual demographic change.

## My Implementation

I implemented the R workflow for Census API acquisition, tract-level demographic aggregation, spatial sampling and visual presentation. I combined `tidycensus`, `tigris` and `sf` with tidyverse data processing, `ggplot2`, `gganimate` and `gifski`. The source retains references to the established mapping methods and tutorials used.

## Data and Dot-Density Method

The analysis queries **American Community Survey (ACS) five-year estimates**, table **B15003**, for the population aged 25 and over, using releases ending in **2014, 2015 and 2016**. Tract-level estimates are grouped into:

- No high-school diploma.
- High school without a bachelor's degree, including some college and associate degrees.
- Bachelor's degree.
- Post-bachelor's qualifications.

After retaining tract/category estimates **greater than 50**, the code requests `round(estimate / 10)` spatial samples per group. Each dot represents approximately ten people; its position is sampled within tract geometry and **does not identify an actual residence**.

{%
  include figure.liquid
  path="assets/img/projects/educational-attainment/educational-attainment-static-map.png"
  alt="Original St. Lawrence County dot-density map, with colored points representing four educational-attainment groups and a legend beneath the map."
  caption="Original static output extracted from the 2020 notebook. This view combines the source vintages; it is not a single-year population map."
  class="img-fluid"
  avoid_scaling=true
%}

## Original Animated Outputs

Both original GIFs are preserved unchanged. Their three frames show ACS release vintages; the second adds roads, water and town labels. Playback is optional, with static first-frame alternatives.

{%
  include research_animation.liquid
  id="educational-attainment-dots"
  path="assets/video/projects/educational-attainment/educational-attainment-dot-density.gif"
  poster="assets/img/projects/educational-attainment/dot-density-poster.png"
  link="/assets/video/projects/educational-attainment/educational-attainment-dot-density.gif"
  alt="Original three-frame dot-density animation of four educational-attainment groups in St. Lawrence County, labeled with ACS vintages 2014, 2015 and 2016."
  poster_alt="First frame of the original dot-density animation, labeled 2014, with four educational-attainment groups."
  caption="Original output.gif: dot-density views of overlapping ACS five-year releases. Sampled point movement is not population movement."
  size="48 KB"
  width="600"
  height="400"
%}

{%
  include research_animation.liquid
  id="educational-attainment-context"
  path="assets/video/projects/educational-attainment/educational-attainment-geographic-context.gif"
  poster="assets/img/projects/educational-attainment/geographic-context-poster.png"
  link="/assets/video/projects/educational-attainment/educational-attainment-geographic-context.gif"
  alt="Original three-frame educational-attainment animation with St. Lawrence County outlines, roads, water and town labels; one dot represents approximately ten people."
  poster_alt="First frame of the original educational-attainment map with geographic outlines, roads, water, town labels and a category legend."
  caption="Original output2.gif: the same visualization with geographic context. Date labels indicate release vintages, not independent annual observations."
  size="67 KB"
  width="600"
  height="400"
  load_script=false
%}

## Limitations

- The ACS windows **2010–2014, 2011–2015 and 2012–2016 overlap**. These frames should not be used to infer annual changes; see [Census comparison guidance](https://www.census.gov/programs-surveys/acs/guidance/comparing-acs-data.html).
- The estimate threshold and rounded dot allocation omit smaller groups and affect representation. ACS margins of error are not propagated into the dots.
- Spatial sampling is illustrative rather than residential-density modeling. CRS, boundary compatibility and sampling assumptions require review before analytical reuse.
- Original inputs, seeds and package/font versions are not fully archived. The updated source has passed syntax checks but has not been rerun end to end.

## Source and Modernization

The repository remains private; this case study shares only sanitized documentation and original cleared visual outputs.

Current modernization removes embedded credentials, replaces machine-specific paths and updates compatibility. The figures above remain **original 2020 outputs**, not results from that modernization. The repository also contains a separate Alameda County example with a different dot scale; it is not presented here as a St. Lawrence result. An interactive dashboard remains a possible future extension.
