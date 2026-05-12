import { PrismaClient } from "@prisma/client";
import { sendErrorResponse, sendSuccessResponse } from "../helpers/helpers.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

