"""Testes da estrutura do pacote. Os testes de cada motor chegam com a implementação."""

import importlib

import argus


def test_versao():
    assert argus.__version__.startswith("0.")


def test_modulos_importam_e_tem_descricao():
    for nome in argus.MODULOS:
        modulo = importlib.import_module(f"argus.{nome}")
        assert modulo.__doc__ and len(modulo.__doc__) > 20, nome
