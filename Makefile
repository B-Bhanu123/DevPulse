# DevPulse Platform Build & Test Automation Makefile

.PHONY: install build run test count-loc docker-build docker-run

install:
	npm install

build:
	npm run build

run:
	npm start

test:
	npm test

count-loc:
	npm run count-loc

docker-build:
	docker build -t devpulse:latest .

docker-run:
	docker run -p 3000:3000 devpulse:latest
