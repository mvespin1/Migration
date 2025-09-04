import { FC } from 'react';

type AnyProps = Record<string, unknown>;

export type BlockComponent = FC<AnyProps>;

type Registry = Record<string, BlockComponent>;

const registry: Registry = {};

export const registerBlock = (typeId: string, component: BlockComponent) => {
  registry[typeId] = component;
};

export const getBlock = (typeId: string) => registry[typeId];

export default registry;

