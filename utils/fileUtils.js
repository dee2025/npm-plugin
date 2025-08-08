import fs from "fs-extra";

export const createFile = async (targetPath, templatePath) => {
  await fs.ensureDir(fs.dirname(targetPath));
  await fs.copy(templatePath, targetPath);
};
