# PurrForm 3D TODO

## Milestone 1: Project Planning and Architecture
- [x] Define app purpose
- [x] Define MVP scope
- [x] Split frontend and backend responsibilities
- [x] Define storage folders
- [x] Define high-level API shape
- [x] Define data flow from upload to 3D preview

## Milestone 2: Frontend Setup
- [x] Create React + TypeScript app with Vite
- [x] Install frontend dependencies
- [x] Install and configure Joy UI
- [x] Replace starter page with branded layout
- [x] Move styled components into separate style files
- [x] Create frontend folder structure
- [x] Build upload image component
- [x] Add selected image preview
- [x] Add API service layer
- [x] Add loading and error UI states

## Milestone 3: Backend Setup
- [ ] Create FastAPI project structure
- [ ] Add environment settings
- [ ] Configure CORS
- [ ] Add health route
- [ ] Add generate route
- [ ] Add local upload storage handling
- [ ] Return structured API responses

## Milestone 4: Image Preprocessing
- [ ] Validate file type and size
- [ ] Remove background with rembg
- [ ] Resize and normalize image
- [ ] Save processed images
- [ ] Return processed image metadata

## Milestone 5: 3D Model Generation
- [ ] Add generation service layer
- [ ] Choose first model integration approach
- [ ] Pass processed image into generation pipeline
- [ ] Export or mock `.glb` output
- [ ] Save generated model
- [ ] Handle generation errors cleanly

## Milestone 6: 3D Model Viewer
- [ ] Install React Three Fiber / Three.js dependencies
- [ ] Create viewer component
- [ ] Load `.glb` model
- [ ] Add camera and lighting
- [ ] Add orbit controls
- [ ] Add loading and error states
- [ ] Add download action

## Milestone 7: Job Status and Progress Tracking
- [ ] Define generation status values
- [ ] Add job ID handling
- [ ] Add status endpoint
- [ ] Show progress state in frontend
- [ ] Plan Redis + Celery version

## Milestone 8: Database and Generation History
- [ ] Define generation record schema
- [ ] Choose PostgreSQL setup
- [ ] Add history endpoint
- [ ] Show past generations in frontend

## Milestone 9: Deployment Preparation
- [ ] Add frontend environment variables
- [ ] Add backend environment variables
- [ ] Prepare frontend for Vercel
- [ ] Prepare backend for Render/Railway/GPU host
- [ ] Abstract local storage for future cloud migration

## Milestone 10: Advanced Features
- [ ] Add authentication
- [ ] Add webcam capture
- [ ] Add shareable links
- [ ] Explore AR preview
- [ ] Add style presets
- [ ] Add admin/dashboard ideas