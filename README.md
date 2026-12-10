# New Zealand Bathymetry

## TODO: complete content and check links.

[![AWS Badge](https://img.shields.io/badge/Open_in_Registry_of_Open_Data_on_AWS-%23FF9900.svg?style=flat&label=New%20Zealand%20Bathymetry&labelColor=%23232F3E)](https://registry.opendata.aws/nz-bathymetry/)
[![STAC Browser Badge](https://img.shields.io/badge/Open_in_STAC_Browser-%2309B3AD?style=flat&label=New%20Zealand%20Bathymetry&labelColor=%23144E63)](https://radiantearth.github.io/stac-browser/#/external/nz-bathymetry.s3-ap-southeast-2.amazonaws.com/catalog.json?.language=en)
[![STAC Map Badge](https://img.shields.io/badge/Open_in_STAC_Map-CF4129?style=flat&label=New%20Zealand%20Bathymetry&labelColor=18181B)](https://developmentseed.org/stac-map/?href=https://nz-bathymetry.s3.ap-southeast-2.amazonaws.com/catalog.json)

Toitū Te Whenua Land Information New Zealand makes New Zealand's bathymetry data freely available to use under an open licence. This public S3 bucket has been made available to enable bulk access and cloud-based data processing.

This repository contains a copy of the [STAC](https://stacspec.org/) Collection metadata for each bathymetry dataset, as well as some guidance documentation.

When a new bathymetry dataset is published, the first step is always that a new Pull Request is opened on this repository, adding a STAC Collection for the new dataset. When this Pull Request is reviewed and merged, a data copying task will automatically be kicked off that moves the data and metadata for that new dataset from internal storage into the `s3://nz-bathymetry` public bucket. The top-level [STAC Catalog](https://nz-bathymetry.s3.ap-southeast-2.amazonaws.com/catalog.json) is also updated to link to the new dataset after the copy task completes.

```mermaid
flowchart LR
    A["New bathymetry dataset processed"] -.->|auto| B["Pull Request opened, adding STAC Collection metadata"]
    B --> C["Pull Request reviewed and merged"]
    C -.->|auto| D["Data and STAC Collection copied to s3://nz-bathymetry"]
    D -.->|auto| E["STAC Catalog updated"]
```

## Quickstart

Browse the archive with [STAC Browser](https://radiantearth.github.io/stac-browser/#/external/nz-bathymetry.s3-ap-southeast-2.amazonaws.com/catalog.json) or access the catalog directly [https://nz-bathymetry.s3.ap-southeast-2.amazonaws.com/catalog.json](https://nz-bathymetry.s3.ap-southeast-2.amazonaws.com/catalog.json)

## Data Access

Toitū Te Whenua Land Information New Zealand owns and maintains a public bucket which is sponsored and shared via the [Registry of Open Data on AWS](https://registry.opendata.aws/nz-bathymetry/) `s3://nz-bathymetry` in `ap-southeast-2`.

Using the [AWS CLI](https://aws.amazon.com/cli/) anyone can access all of the bathymetry data specified in this repository.

```
aws s3 ls --no-sign-request s3://nz-bathymetry/
```

For more information on interacting with the metadata and data in `s3://nz-bathymetry`, see further guidance:

- [Tools](docs/tools.md) covers some of the STAC ecosystem tools that can be used to interact with our STAC Catalog.

## Data Overview

TODO: describe the bathymetry products, naming and TIFF specification.

## Related

- For access to LINZ's aerial and satellite imagery see [linz/imagery](https://github.com/linz/imagery)
- For access to LINZ's elevation data see [linz/elevation](https://github.com/linz/elevation).
- For access to LINZ's coastal elevation data see [linz/coastal](https://github.com/linz/coastal/).

## License

Source code is licensed under [MIT](LICENSE).

All metadata and docs are licensed under [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/).

TODO: data licence and attribution wording for the bathymetry data.
