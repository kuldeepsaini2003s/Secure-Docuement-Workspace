import { Request, Response, NextFunction } from "express";
import { listShares, grantShare, revokeShare } from "./sharing.service.js";

const getShares = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const shares = await listShares(req.user!, req.params.id);
    res.status(200).json({ success: true, data: shares });
  } catch (error) {
    next(error);
  }
};

const addShare = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { principalId, level } = req.body;
    const share = await grantShare(req.user!, req.params.id, principalId, level);
    res.status(201).json({ success: true, message: "Access granted", data: share });
  } catch (error) {
    next(error);
  }
};

const removeShare = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await revokeShare(req.user!, req.params.id, req.params.shareId);
    res.status(200).json({ success: true, message: "Access revoked" });
  } catch (error) {
    next(error);
  }
};

export { getShares, addShare, removeShare };
