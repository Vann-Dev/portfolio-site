#!/bin/bash
# Workaround for npm cache permission issue in containerized environment
npm install --cache /tmp/.npm-cache "$@"
