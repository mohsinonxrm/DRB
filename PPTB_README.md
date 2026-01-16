# Dataverse REST Builder for PowerPlatform Toolbox

This is the PowerPlatform Toolbox integration of Dataverse REST Builder (DRB).

## About

Dataverse REST Builder is an application to create and execute requests against the Dataverse Web API endpoint. It now supports running within PowerPlatform Toolbox with full integration of PPTB's connection management and APIs.

## Features

- **Connection Management**: Automatically uses the active PPTB connection
- **Authentication**: No manual token management required - handled by PPTB
- **Multiple Request Types**: Support for all major Dataverse operations
  - Retrieve Single
  - Retrieve Multiple
  - Create
  - Update
  - Delete
  - Associate/Disassociate
  - Execute Custom APIs/Actions
  - Execute Workflows
  - FetchXML Queries
  - And more...

- **Code Generation**: Generate code in multiple formats
  - Xrm.WebApi
  - Fetch API
  - jQuery
  - XHR
  - Power Automate
  - FetchXML
  - Power Query (M)
  - C# SDK

- **Export Options**:
  - Postman Collections
  - REST Client (VS Code)
  - Thunder Client

## Usage

1. Connect to your Dataverse environment in PowerPlatform Toolbox
2. Open Dataverse REST Builder
3. Create a new collection or load an existing one
4. Build your requests using the intuitive interface
5. Execute requests and view results
6. Generate code for your preferred platform

## PPTB Integration

When running inside PowerPlatform Toolbox, DRB automatically:
- Detects the active connection
- Uses PPTB's `dataverseAPI` for all Dataverse operations
- Subscribes to connection change events for seamless environment switching
- Leverages PPTB's authentication system

## Backward Compatibility

DRB continues to work in all its existing environments:
- Standalone web application
- XrmToolBox
- Browser Extension (Chrome/Edge)
- Dataverse DevTools (VS Code)
- Inside Dataverse forms
- PowerPlatform Toolbox (NEW!)

## Resources

- **GitHub**: https://github.com/GuidoPreite/DRB
- **Demo**: https://guidopreite.github.io/DRB/
- **Twitter**: @crmanswers
- **Blog**: https://www.crmanswers.net

## Author

PowerPlatform Toolbox Integration by Mohsin On xRM

Original Dataverse REST Builder created by Guido Preite

## Contributors

- Guido Preite - Original DRB Creator
- Mohsin On xRM - PPTB Integration

## License

MIT License - See LICENSE file for details
